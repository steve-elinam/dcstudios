import { useState } from 'react';

/**
 * Image wrapper that renders a clean dark caption frame if an image fails to load.
 */
export default function MediaImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
  loading = 'lazy',
  decoding = 'async',
  ...rest
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center bg-card ${className}`}
      >
        <span className="px-6 text-center text-[13px] text-muted">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={() => setFailed(true)}
      className={imgClassName}
      {...rest}
    />
  );
}
