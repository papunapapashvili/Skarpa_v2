'use client';

import Image from 'next/image';
import { useState } from 'react';
import { generateFallbackImage, getCategoryIcon } from '../../lib/imageUtils';

interface FallbackImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  fallbackSrc?: string;
  category?: string;
}

export default function FallbackImage({
  src,
  alt,
  width,
  height,
  className = '',
  fallbackSrc,
  category
}: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      // Try fallback image first, then generate a category-specific placeholder
      if (fallbackSrc) {
        setImgSrc(fallbackSrc);
      } else {
        // Generate a category-specific fallback image
        const fallbackImageUrl = generateFallbackImage({
          width,
          height,
          text: alt,
          category
        });
        setImgSrc(fallbackImageUrl);
      }
    }
  };

  return (
    <div className="relative w-full h-full bg-gray-100 flex items-center justify-center">
      <Image
        src={imgSrc}
        alt={alt}
        width={width}
        height={height}
        className={className}
        onError={handleError}
        unoptimized={imgSrc.includes('placeholder')} // Disable optimization for placeholder images
      />
      {hasError && !fallbackSrc && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-center text-gray-400">
            <div className="text-4xl mb-2">{getCategoryIcon(category || 'General')}</div>
            <p className="text-xs text-gray-500">Image unavailable</p>
          </div>
        </div>
      )}
    </div>
  );
}
