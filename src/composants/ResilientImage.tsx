/**
 * ============================================================================
 * COMPOSANT IMAGE RÉSILIENTE
 * Affiche une image avec repli visuel élégant en cas d'erreur de chargement.
 * ============================================================================
 */

import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  width?: number;
  height?: number;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  width,
  height,
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[var(--soft)] text-[var(--mute)] p-4 text-center ${className}`}
        style={style}
      >
        <ImageOff className="w-6 h-6 opacity-60" aria-hidden="true" />
        <span className="text-xs font-medium leading-snug max-w-[18ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
}
