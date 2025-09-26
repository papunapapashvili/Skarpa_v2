'use client';

import { useState, useMemo, useEffect } from 'react';
import { allProducts } from '../../data/products';
import { legoProducts } from '../../data/legoProducts';
import { Header } from './components/Header';
import { Landing } from './components/Landing';
import ProductGrid from './components/ProductGrid';
import BigCardsSection from './components/BigCardsSection';
import { HelpfulFoxy } from '../../components/ui/HelpfulFoxy';
import { Footer } from '../../components/ui/Footer';

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showHelpfulFoxy, setShowHelpfulFoxy] = useState(false);
  const [hasScrolledToGrid, setHasScrolledToGrid] = useState(false);

  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  useEffect(() => {
    const handleScroll = () => {
      // Check if user has scrolled past the landing section and reached the product grid
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Show Foxy when user scrolls down enough to see the product grid
      if (scrollY > windowHeight * 0.5 && !hasScrolledToGrid) {
        setHasScrolledToGrid(true);
        // Show Foxy after a short delay
        setTimeout(() => {
          setShowHelpfulFoxy(true);
        }, 2000);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasScrolledToGrid]);

  const handleCloseFoxy = () => {
    setShowHelpfulFoxy(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      <Landing 
        searchTerm={searchTerm} 
        onSearchChange={setSearchTerm} 
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Big Cards Section with Slideshow */}
        <BigCardsSection featuredProducts={legoProducts} />
        
        {/* Search and Filter Section */}
        <div className="mt-16">
          
          <ProductGrid 
            products={filteredProducts}
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
          />
        </div>
      </main>

      {/* Helpful Foxy Component */}
      <HelpfulFoxy 
        isVisible={showHelpfulFoxy} 
        onClose={handleCloseFoxy} 
      />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
