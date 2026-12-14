import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function DishImage({ src, alt, className = '' }: DishImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-palette-cream via-palette-amber/50 to-palette-tangerine/40 dark:from-dark-surface-muted dark:via-dark-surface-soft dark:to-dark-accent-soft text-ink dark:text-dark-ink select-none ${className}`}
      >
        <Utensils className="w-5 h-5 text-ink/80 dark:text-dark-warm-gold" aria-hidden="true" />
        <span className="font-label text-xs text-ink-muted dark:text-dark-ink-muted px-2 text-center truncate max-w-full">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
