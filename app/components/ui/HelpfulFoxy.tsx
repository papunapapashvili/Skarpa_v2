'use client'

import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface HelpfulFoxyProps {
  isVisible: boolean;
  onClose: () => void;
}

export const HelpfulFoxy: React.FC<HelpfulFoxyProps> = ({ isVisible, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchBar, setShowSearchBar] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (isVisible) {
      // Show search bar after a short delay
      const timer = setTimeout(() => {
        setShowSearchBar(true);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setShowSearchBar(false);
      setSearchQuery('');
    }
  }, [isVisible]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      onClose();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 animate-slideInRight">
      <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4 max-w-sm">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 bg-gray-600 hover:bg-gray-700 text-white rounded-full w-6 h-6 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Foxy Image */}
        <div className="text-center mb-4">
          <Image
            src="/Helpful-foxy.png"
            alt="Helpful Foxy"
            className="w-25 h-25 mx-auto object-contain"
            width={100}
            height={100}
          />
        </div>

        {/* Message */}
        <div className="text-center mb-4">
          <p className="text-sm text-gray-700 leading-relaxed">
            Hi there! I&apos;m here to help you find exactly what you&apos;re looking for! 
            Just type what you need in the search bar below and I&apos;ll help you find the best deals.
          </p>
        </div>

        {/* Search Bar */}
        {showSearchBar && (
          <div className="animate-fadeInUp">
            <form onSubmit={handleSearch} className="space-y-3">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="What are you looking for?"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  autoFocus
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors text-sm font-medium"
              >
                Find Deals
              </button>
            </form>
          </div>
        )}

        {/* Fun message */}
        <div className="text-center mt-3">
          <p className="text-xs text-gray-500 italic">
            🦊 Let&apos;s find some amazing deals together!
          </p>
        </div>
      </div>
    </div>
  );
};
