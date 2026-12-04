import { useState } from 'react';

export default function LazyImage({ src, alt = '', className = '', width, height, loading = 'lazy' }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [fallbackToOriginal, setFallbackToOriginal] = useState(false);

  if (!src) return null;

  const originalSrc = src.replace(/\.webp(?=\?|$)/i, '');

  return (
    <img
      src={error ? '/assets/images/vetham/logo-org.png' : fallbackToOriginal ? originalSrc : src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (!fallbackToOriginal && /\.webp(?=\?|$)/i.test(src)) {
          setFallbackToOriginal(true);
          return;
        }
        setError(true);
      }}
      style={loaded ? undefined : { background: '#f0ebe3' }}
    />
  );
}
