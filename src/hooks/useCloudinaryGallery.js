import { useEffect, useState } from 'react';
import {
  CLOUDINARY_CLOUD_NAME,
  FALLBACK_GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  buildCloudinaryImageUrl,
  buildCloudinaryListUrl,
  formatResourceTitle,
} from '../config/cloudinary';

const TAG_CATEGORIES = GALLERY_CATEGORIES.filter((cat) => Boolean(cat.tag));

/**
 * Fetches tag-based Cloudinary Resource List JSON feeds with automatic fallback sample items.
 */
export function useCloudinaryGallery({
  cloudName = CLOUDINARY_CLOUD_NAME,
  fetchImpl = globalThis.fetch,
} = {}) {
  const isUnconfigured =
    !cloudName ||
    cloudName === 'demo_placeholder' ||
    typeof fetchImpl !== 'function';

  const [state, setState] = useState(() => ({
    items: isUnconfigured ? FALLBACK_GALLERY_ITEMS : [],
    isLoading: !isUnconfigured,
    isFallback: isUnconfigured,
    error: null,
  }));

  useEffect(() => {
    if (isUnconfigured) {
      setState({
        items: FALLBACK_GALLERY_ITEMS,
        isLoading: false,
        isFallback: true,
        error: null,
      });
      return undefined;
    }

    let cancelled = false;
    const controller =
      typeof AbortController !== 'undefined' ? new AbortController() : null;

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    async function loadGallery() {
      const results = await Promise.allSettled(
        TAG_CATEGORIES.map(async (cat) => {
          const response = await fetchImpl(
            buildCloudinaryListUrl(cloudName, cat.tag),
            controller ? { signal: controller.signal } : undefined
          );
          if (!response.ok) {
            throw new Error(`HTTP ${response.status} for tag ${cat.tag}`);
          }
          const payload = await response.json();
          const resources = Array.isArray(payload?.resources)
            ? payload.resources
            : [];

          return resources.map((resource) => ({
            id: `${cat.id}-${resource.public_id}`,
            publicId: resource.public_id,
            title:
              resource.context?.custom?.caption ||
              formatResourceTitle(resource.public_id, cat.label),
            category: cat.id,
            categoryLabel: cat.label,
            location: resource.context?.custom?.location || null,
            thumbnailUrl: buildCloudinaryImageUrl(cloudName, resource, 800),
            fullUrl: buildCloudinaryImageUrl(cloudName, resource, 1600),
          }));
        })
      );

      if (cancelled) return;

      const combined = results
        .filter((res) => res.status === 'fulfilled')
        .flatMap((res) => res.value);

      if (combined.length > 0) {
        setState({
          items: combined,
          isLoading: false,
          isFallback: false,
          error: null,
        });
      } else {
        setState({
          items: FALLBACK_GALLERY_ITEMS,
          isLoading: false,
          isFallback: true,
          error: 'Using studio sample gallery',
        });
      }
    }

    loadGallery();

    return () => {
      cancelled = true;
      if (controller) {
        controller.abort();
      }
    };
  }, [cloudName, fetchImpl, isUnconfigured]);

  return state;
}
