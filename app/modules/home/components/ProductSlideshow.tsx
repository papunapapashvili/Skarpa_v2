'use client';

import { useState, useEffect } from 'react';
import { Product } from '../../../data/products';
import Image from 'next/image';

interface ProductSlideshowProps {
  products: Product[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export default function ProductSlideshow({ 
  products, 
  autoPlay = true, 
  autoPlayInterval = 5000 
}: ProductSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay || products.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === products.length - 1 ? 0 : prevIndex + 1
      );
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, products.length]);

  if (products.length === 0) return null;

  const currentProduct = products[currentIndex];

  return (
    <div className="relative h-full bg-white w-full h-full rounded-2xl overflow-hidden shadow-lg">
      {/* Product Image - Full Background */}
      <div className="absolute flex justify-center items-center bg-white inset-0 z-0">
        <Image
          src={currentProduct.image}
          alt={currentProduct.name}
          className="w-1/2 h-1/2 object-contain"
          onError={(e) => {
            e.currentTarget.src =
              'https://via.placeholder.com/800x500/fef3c7/f59e0b?text=LEGO+Product';
          }}
          width={1000}
          height={1000}
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex h-full items-end">
        {/* Left Side - Product Info */}
        <div className="flex-1 p-4 sm:p-6 md:p-8 flex flex-col justify-center">
          <div className="max-w-sm">
            {/* Product Name */}
            <h2 className="text-sm sm:text-base md:text-lg font-bold text-white mb-2 leading-snug">
              {currentProduct.name}
            </h2>

            {/* Price and Discount */}
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-sm sm:text-base md:text-lg font-bold text-white">
                ${currentProduct.price}
              </span>
              <span className="text-[10px] sm:text-xs md:text-sm text-white line-through">
                ${currentProduct.originalPrice}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-1 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 ${
                      i < Math.floor(currentProduct.rating)
                        ? 'text-yellow-400'
                        : 'text-gray-400'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-[9px] sm:text-[11px] md:text-xs text-gray-300">
                {currentProduct.rating} ({currentProduct.reviews} reviews)
              </span>
            </div>

            {/* Action Button */}
            <a
              href={currentProduct.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 sm:space-x-2 bg-white text-gray-900 px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl text-[10px] sm:text-xs md:text-sm"
            >
              <span>Shop Now</span>
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex-1"></div>
      </div>

      {/* Dots Indicator */}
      {products.length > 1 && (
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1.5 sm:space-x-2 z-20">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? 'bg-gray-900 scale-110'
                  : 'bg-white/60 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
