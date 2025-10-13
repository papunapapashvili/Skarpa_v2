'use client';

import { useMemo } from 'react';
import { allProducts } from '../../data/products';
import { legoProducts } from '../../data/legoProducts';
import { Header } from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategoryCards from './components/CategoryCards';
import DealsOfTheDay from './components/DealsOfTheDay';
import ProductSection from './components/ProductSection';
import { Footer } from '../../components/ui/Footer';
import { useGeolocation } from '../../hooks/useGeolocation';

export default function HomePage() {
  // Capture visitor location on page load
  const { isLocationCaptured, error, loading } = useGeolocation();
  // Get top products by category
  const electronicProducts = useMemo(() => 
    allProducts.filter(p => p.category === 'Electronics').slice(0, 8), 
    []
  );
  
  const fashionProducts = useMemo(() => 
    allProducts.filter(p => p.category === 'Fashion').slice(0, 8), 
    []
  );
  
  const toyProducts = useMemo(() => 
    allProducts.filter(p => p.category === 'Toys').slice(0, 8), 
    []
  );
  
  const homeProducts = useMemo(() => 
    allProducts.filter(p => p.category === 'Home & Garden').slice(0, 8), 
    []
  );

  // Get newest products
  const newestProducts = useMemo(() => 
    [...allProducts].sort((a, b) => b.id.localeCompare(a.id)).slice(0, 8),
    []
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      {/* Hero Banner */}
      {/* <HeroBanner /> */}
      
      {/* Category Cards */}
      <CategoryCards />
      
      {/* Main Content */}
      <main className="space-y-8 pb-12">
        {/* Today's Deals */}
        <DealsOfTheDay products={allProducts} />
        
        {/* LEGO Featured Section */}
        <ProductSection 
          title="LEGO Collections" 
          products={legoProducts} 
          viewAllLink="/explore?category=Toys"
        />
        
        {/* Electronics Section */}
        {electronicProducts.length > 0 && (
          <ProductSection 
            title="Electronics" 
            products={electronicProducts} 
            viewAllLink="/explore?category=Electronics"
          />
        )}
        
        {/* New Arrivals */}
        <ProductSection 
          title="New Arrivals" 
          products={newestProducts} 
          viewAllLink="/explore?sort=newest"
        />
        
        {/* Fashion Section */}
        {fashionProducts.length > 0 && (
          <ProductSection 
            title="Fashion & Apparel" 
            products={fashionProducts} 
            viewAllLink="/explore?category=Fashion"
          />
        )}
        
        {/* Toys Section */}
        {toyProducts.length > 0 && (
          <ProductSection 
            title="Toys & Games" 
            products={toyProducts} 
            viewAllLink="/explore?category=Toys"
          />
        )}
        
        {/* Home & Garden Section */}
        {homeProducts.length > 0 && (
          <ProductSection 
            title="Home & Garden" 
            products={homeProducts} 
            viewAllLink="/explore?category=Home%20%26%20Garden"
          />
        )}
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
