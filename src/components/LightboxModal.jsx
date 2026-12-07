import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import MediaImage from './MediaImage';

/**
 * Fullscreen Lightbox dialog with keyboard Escape, Left/Right navigation, and backdrop dismiss.
 */
export default function LightboxModal({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const isOpen =
    currentIndex !== null &&
    currentIndex >= 0 &&
    Array.isArray(items) &&
    Boolean(items[currentIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNext();
      } else if (event.key === 'ArrowLeft') {
        onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen) {
    return null;
  }

  const currentItem = items[currentIndex];
  const hasMultiple = items.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      data-testid="portfolio-lightbox"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 p-4 sm:p-8"
    >
      <div className="relative flex w-full max-w-5xl flex-col items-center">
        <div className="mb-4 flex w-full items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="font-medium text-gold-muted">
              {currentItem.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {currentIndex + 1} / {items.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition-colors hover:border-gold/60 hover:text-gold-hover"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex w-full items-center justify-center">
          {hasMultiple && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous image"
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-obsidian/80 text-ivory transition-colors hover:border-gold/60 hover:text-gold-hover sm:-left-5"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <MediaImage
            src={currentItem.fullUrl}
            alt={currentItem.title}
            loading="eager"
            fallbackLabel={currentItem.categoryLabel}
            className="aspect-[4/3] w-full max-w-3xl rounded-sm"
            imgClassName="max-h-[78vh] w-auto max-w-full rounded-sm object-contain"
          />

          {hasMultiple && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next image"
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-obsidian/80 text-ivory transition-colors hover:border-gold/60 hover:text-gold-hover sm:-right-5"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-4 flex w-full flex-wrap items-baseline justify-between gap-3 border-t border-line pt-4">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-[13px] font-medium text-gold-muted">
              {currentItem.categoryLabel}
            </span>
            <h3 className="font-display text-lg font-medium text-ivory">
              {currentItem.title}
            </h3>
          </div>
          {currentItem.location && (
            <p className="text-xs text-muted">{currentItem.location}</p>
          )}
        </div>
      </div>
    </div>
  );
}
