'use client';

import { Product } from '../../../data/products';
import ProductCard from './ProductCard';
import { Clock, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface DealsOfTheDayProps {
  products: Product[];
}

export default function DealsOfTheDay({ products }: DealsOfTheDayProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const topDeals = products
    .filter(p => p.discount > 30)
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 8);

  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Today&apos;s Deals</h2>
            <div className="flex items-center text-red-600 font-semibold">
              <Clock className="w-5 h-5 mr-2" />
              <span className="text-lg">
                {String(timeLeft.hours).padStart(2, '0')}:
                {String(timeLeft.minutes).padStart(2, '0')}:
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="ml-2 text-sm text-gray-600">remaining</span>
            </div>
          </div>
          <a
            href="/explore?sort=discount-desc"
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
          >
            View All Deals
            <ChevronRight className="w-4 h-4 ml-1" />
          </a>
        </div>

        <div className="w-full h-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-4">
          {topDeals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
