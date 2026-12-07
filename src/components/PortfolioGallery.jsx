import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../config/cloudinary';
import { useCloudinaryGallery } from '../hooks/useCloudinaryGallery';
import LightboxModal from './LightboxModal';
import MediaImage from './MediaImage';

const PREVIEW_COUNT = 12;

/**
 * Editorial Portfolio Gallery supporting a Home preview (`variant="preview"`) and full `/portfolio` gallery (`variant="full"`).
 */
export default function PortfolioGallery({
  galleryOptions,
  variant = 'preview',
} = {}) {
  const { items, isLoading } = useCloudinaryGallery(galleryOptions);
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const isPreview = variant === 'preview';

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') {
      return items;
    }
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const visibleItems = useMemo(() => {
    if (isPreview) {
      return filteredItems.slice(0, PREVIEW_COUNT);
    }
    return filteredItems;
  }, [filteredItems, isPreview]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setLightboxIndex(null);
  };

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  return (
    <section
      id={isPreview ? 'portfolio' : 'portfolio-gallery'}
      aria-labelledby="portfolio-heading"
      className={isPreview ? 'section-y bg-obsidian' : 'bg-obsidian py-10 md:py-16'}
    >
      <div className="container-page">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Portfolio</p>
            {isPreview ? (
              <h2 id="portfolio-heading" className="h2-section mt-5">
                Sample Portfolio
              </h2>
            ) : (
              <h1 id="portfolio-heading" className="h1-display mt-4">
                Portfolio Gallery
              </h1>
            )}
          </div>

          <div className="lg:col-span-5">
            <p className="lead">
              A curated selection across multi-camera broadcasts, weddings,
              memorials, corporate summits, cinematography, and portraits.
            </p>
            {!isPreview && !isLoading && (
              <p className="mt-2 text-xs font-medium text-gold-muted">
                {filteredItems.length}{' '}
                {filteredItems.length === 1 ? 'work' : 'works'}
              </p>
            )}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Portfolio category filters"
          className="no-scrollbar mt-10 flex gap-7 overflow-x-auto border-b border-line"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category.id)}
                className={`-mb-px shrink-0 border-b pb-4 text-[15px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'border-gold text-ivory'
                    : 'border-transparent text-muted hover:text-ivory'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {isLoading ? (
          <div
            data-testid="portfolio-loading-grid"
            className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
          >
            {[0, 1, 2, 3].map((skeleton) => (
              <div
                key={skeleton}
                className="aspect-[5/7] animate-pulse rounded-md bg-card"
              />
            ))}
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-5 sm:gap-y-9 md:grid-cols-3 lg:grid-cols-4">
              {visibleItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${item.title} in lightbox`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : (index % 4) * 0.06,
                    ease: 'easeOut',
                  }}
                  className="group text-left"
                >
                  <div className="media-zoom aspect-[5/7] overflow-hidden rounded-md bg-card">
                    <MediaImage
                      src={item.thumbnailUrl}
                      alt={item.title}
                      fallbackLabel={item.categoryLabel}
                      imgClassName="h-full w-full object-cover object-[center_18%]"
                    />
                  </div>

                  <div className="mt-3">
                    <p className="text-[11px] font-medium text-gold-muted sm:text-xs">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-display text-sm font-medium leading-snug text-ivory transition-colors group-hover:text-gold-hover sm:text-base">
                      {item.title}
                    </h3>
                    {item.location && (
                      <p className="mt-0.5 text-xs text-muted sm:text-sm">
                        {item.location}
                      </p>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>

            {isPreview && (
              <div className="mt-10 flex justify-center">
                <Link to="/portfolio" className="btn-secondary">
                  <span>View Full Portfolio</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </>
        )}

        <LightboxModal
          items={visibleItems}
          currentIndex={lightboxIndex}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </section>
  );
}
