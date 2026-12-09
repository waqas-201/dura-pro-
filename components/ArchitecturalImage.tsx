'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  fallbackLabel?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  fill = false,
  width,
  height,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = 'object-cover',
  fallbackLabel,
}: ArchitecturalImageProps) {
  const [errorSrc, setErrorSrc] = useState<string | null>(null);
  const hasError = errorSrc === src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-travertine text-taupe ${
          fill ? 'absolute inset-0 h-full w-full' : 'h-full w-full min-h-[240px]'
        }`}
      >
        <div className="px-6 text-center">
          <p className="font-serif text-lg text-espresso">{fallbackLabel || 'Dura-Pro Architectural Surface'}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-taupe">Karachi · Since 2013</p>
        </div>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        className={className}
        onError={() => setErrorSrc(src)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 1200}
      height={height || 900}
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setErrorSrc(src)}
    />
  );
}
