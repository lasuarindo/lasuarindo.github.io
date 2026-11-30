import React, { useEffect, useRef, useState } from 'react';

/**
 * Image frame with a shimmer placeholder. The skeleton covers the frame until
 * the photo has loaded, so a slow or cached image never leaves an empty-looking
 * gap. Native `loading`/`fetchPriority` hints are passed through untouched.
 */
export function LazyImage({
  src,
  srcSet,
  sizes,
  alt = '',
  width,
  height,
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
  className = '',
  wrapperClassName = '',
  placeholder = true,
  ...imgProps
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  // A cached image can finish before React attaches the load handler.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src, srcSet]);

  return (
    <span
      className={`lazy-image ${wrapperClassName}`.trim()}
      data-loaded={loaded ? 'true' : 'false'}
    >
      {placeholder ? <span className="lazy-image__shimmer" aria-hidden="true" /> : null}
      <img
        {...imgProps}
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        className={className}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </span>
  );
}

export default LazyImage;
