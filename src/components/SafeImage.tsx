import { useState } from 'react';
import { Shirt } from 'lucide-react';
import type { ImageFitMode } from '../data/catalog';

interface SafeImageProps {
  src: string;
  alt: string;
  fit?: ImageFitMode;
  positionClass?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  fit = 'cover',
  positionClass = 'object-center',
  className = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-studio text-ink-muted p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Shirt className="w-8 h-8 stroke-[1.25] text-taupe" />
        <span className="text-xs leading-relaxed max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${
        fit === 'contain' ? 'object-contain' : 'object-cover'
      } ${positionClass} ${className}`}
    />
  );
}
