import { describe, expect, it, vi } from 'vitest';
import { render, renderHook, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import {
  FALLBACK_GALLERY_ITEMS,
  buildCloudinaryImageUrl,
  buildCloudinaryListUrl,
} from '../config/cloudinary';
import { useCloudinaryGallery } from '../hooks/useCloudinaryGallery';
import PortfolioGallery from '../components/PortfolioGallery';

describe('Cloudinary URL builders', () => {
  it('builds tag-based resource list URL and optimized delivery URLs', () => {
    expect(buildCloudinaryListUrl('dcstudios', 'weddings')).toBe(
      'https://res.cloudinary.com/dcstudios/image/list/weddings.json'
    );

    const resource = {
      public_id: 'weddings/kente-ceremony',
      version: 1700001234,
      format: 'webp',
    };

    expect(buildCloudinaryImageUrl('dcstudios', resource, 800)).toBe(
      'https://res.cloudinary.com/dcstudios/image/upload/f_auto,q_auto,w_800/v1700001234/weddings/kente-ceremony.webp'
    );
    expect(buildCloudinaryImageUrl('dcstudios', resource, 1600)).toBe(
      'https://res.cloudinary.com/dcstudios/image/upload/f_auto,q_auto,w_1600/v1700001234/weddings/kente-ceremony.webp'
    );
  });
});

describe('useCloudinaryGallery', () => {
  it('returns curated fallback sample items when cloudName is demo_placeholder', () => {
    const fetchMock = vi.fn();
    const { result } = renderHook(() =>
      useCloudinaryGallery({ cloudName: 'demo_placeholder', fetchImpl: fetchMock })
    );

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isFallback).toBe(true);
    expect(result.current.items).toEqual(FALLBACK_GALLERY_ITEMS);
  });

  it('fetches all 6 tagged feeds when configured with a live cloudName', async () => {
    const fetchMock = vi.fn().mockImplementation(async (url) => {
      if (url.includes('/portraits.json')) {
        return {
          ok: true,
          json: async () => ({
            resources: [
              {
                public_id: 'portraits/studio-star',
                version: 101,
                format: 'jpg',
                context: { custom: { caption: 'Studio Star Portrait', location: 'Techiman' } },
              },
            ],
          }),
        };
      }
      if (url.includes('/weddings.json')) {
        return {
          ok: true,
          json: async () => ({
            resources: [
              { public_id: 'weddings/kente_gold', version: 102, format: 'png' },
            ],
          }),
        };
      }
      return {
        ok: true,
        json: async () => ({ resources: [] }),
      };
    });

    const { result } = renderHook(() =>
      useCloudinaryGallery({ cloudName: 'dcreative_live', fetchImpl: fetchMock })
    );

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(fetchMock).toHaveBeenCalledTimes(6);
    expect(result.current.isFallback).toBe(false);
    expect(result.current.items).toHaveLength(2);
    expect(result.current.items[0]).toMatchObject({
      category: 'weddings',
      title: 'Kente Gold',
      thumbnailUrl:
        'https://res.cloudinary.com/dcreative_live/image/upload/f_auto,q_auto,w_800/v102/weddings/kente_gold.png',
      fullUrl:
        'https://res.cloudinary.com/dcreative_live/image/upload/f_auto,q_auto,w_1600/v102/weddings/kente_gold.png',
    });
    expect(result.current.items[1]).toMatchObject({
      category: 'portraits',
      title: 'Studio Star Portrait',
      location: 'Techiman',
    });
  });

  it('falls back gracefully when Cloudinary requests fail', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() =>
      useCloudinaryGallery({ cloudName: 'dcreative_live', fetchImpl: fetchMock })
    );

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.isFallback).toBe(true);
    expect(result.current.items).toEqual(FALLBACK_GALLERY_ITEMS);
  });
});

describe('PortfolioGallery & LightboxModal', () => {
  it('renders Sample Portfolio preview on Home with View Full Portfolio link to /portfolio', () => {
    render(
      <MemoryRouter>
        <PortfolioGallery variant="preview" />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'Sample Portfolio' })
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('button', { name: /Open .* in lightbox/i })
    ).toHaveLength(12);

    const viewFullLink = screen.getByRole('link', {
      name: /View Full Portfolio/i,
    });
    expect(viewFullLink).toHaveAttribute('href', '/portfolio');
  });

  it('filters all 35 gallery items across all 7 category tabs in full Portfolio Gallery mode', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <PortfolioGallery variant="full" />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Portfolio Gallery' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /View Full Portfolio/i })
    ).not.toBeInTheDocument();

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(7);

    const allTab = screen.getByRole('tab', { name: 'All Works' });
    const weddingsTab = screen.getByRole('tab', { name: 'Weddings' });
    const funeralsTab = screen.getByRole('tab', { name: 'Funerals' });
    const eventsTab = screen.getByRole('tab', { name: 'Corporate Events' });
    const photographyTab = screen.getByRole('tab', { name: 'Photography' });

    expect(allTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getAllByRole('button', { name: /Open .* in lightbox/i })
    ).toHaveLength(35);

    await user.click(weddingsTab);
    expect(weddingsTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getAllByRole('button', { name: /Open .* in lightbox/i })
    ).toHaveLength(11);
    expect(screen.getByText('White wedding ceremony')).toBeInTheDocument();
    expect(
      screen.queryByText('Memorial service coverage')
    ).not.toBeInTheDocument();

    await user.click(funeralsTab);
    expect(funeralsTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getAllByRole('button', { name: /Open .* in lightbox/i })
    ).toHaveLength(1);
    expect(screen.getByText('Memorial service coverage')).toBeInTheDocument();

    await user.click(eventsTab);
    expect(eventsTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getAllByRole('button', { name: /Open .* in lightbox/i })
    ).toHaveLength(4);
    expect(screen.getByText('Conference stage production')).toBeInTheDocument();

    await user.click(photographyTab);
    expect(photographyTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getAllByRole('button', { name: /Open .* in lightbox/i })
    ).toHaveLength(12);
    expect(screen.getByText('Studio portrait session')).toBeInTheDocument();

    await user.click(allTab);
    expect(
      screen.getAllByRole('button', { name: /Open .* in lightbox/i })
    ).toHaveLength(35);
  });

  it('opens Lightbox, navigates next/previous, and closes via button or Escape key', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <PortfolioGallery variant="preview" />
      </MemoryRouter>
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Open Live event broadcast in lightbox',
      })
    );

    const dialog = screen.getByTestId('portfolio-lightbox');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-label', 'Live event broadcast');
    expect(screen.getByText('1 / 12')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next image' }));
    expect(screen.getByTestId('portfolio-lightbox')).toHaveAttribute(
      'aria-label',
      'White wedding ceremony'
    );
    expect(screen.getByText('2 / 12')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Previous image' }));
    expect(screen.getByTestId('portfolio-lightbox')).toHaveAttribute(
      'aria-label',
      'Live event broadcast'
    );

    await user.keyboard('{Escape}');
    expect(screen.queryByTestId('portfolio-lightbox')).not.toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: 'Open Traditional engagement in lightbox',
      })
    );
    expect(screen.getByTestId('portfolio-lightbox')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close lightbox' }));
    expect(screen.queryByTestId('portfolio-lightbox')).not.toBeInTheDocument();
  });
});
