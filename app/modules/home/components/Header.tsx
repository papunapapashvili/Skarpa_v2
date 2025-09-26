'use client'

import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";

const slogans = [
  "SMART WAY TO SHOP",
  "FIND THE BEST DEALS, FAST",
  "ALL THE DISCOUNTS IN ONE PLACE",
  "SAVING MADE SIMPLE",
];

export const Header = () => {
  const router = useRouter();
  const [showBanner, setShowBanner] = useState(true);
  const [isSticky, setIsSticky] = useState(false);
  const [currentSloganIndex, setCurrentSloganIndex] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);


  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const bannerHeight = showBanner ? 40 : 0; // Assuming banner height is 40px
      setIsSticky(window.scrollY > bannerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showBanner]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (showBanner) {
      interval = setInterval(() => {
        setCurrentSloganIndex((prevIndex) => (prevIndex + 1) % slogans.length);
      }, 5000); // Change slogan every 5 seconds
    }
    return () => clearInterval(interval);
  }, [showBanner]);

  return (
    <>
      {/* Top Banner */}
      {showBanner && (
        <div className="bg-primary text-black text-center py-2 px-4 text-sm font-medium relative">
            {slogans[currentSloganIndex]}
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 text-white hover:bg-white/10"
            onClick={() => setShowBanner(false)}
          >
            <X className="h-4 w-4 text-black" />
          </Button>
        </div>
      )}

      {/* Main Header */}
      <header 
        className={`bg-white border-b border-gray-200 transition-all duration-200 ${
          isSticky ? "fixed top-0 left-0 right-0 z-50 shadow-sm" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="h-25 w-auto"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-600 hover:text-black transition-colors text-sm tracking-wide"
            >
              HOME
            </Link>
            <a 
              href="/explore" 
              className="text-gray-600 hover:text-black transition-colors text-sm tracking-wide"
            >
              EXPLORE
            </a>
            <a 
              href="/search" 
              className="text-gray-600 hover:text-black transition-colors text-sm tracking-wide"
            >
              SEARCH
            </a>
            {/* <a 
              href="#" 
              className="text-gray-600 hover:text-black transition-colors text-sm tracking-wide"
            >
              MEN
            </a>
            <a 
              href="#" 
              className="text-gray-600 hover:text-black transition-colors text-sm tracking-wide"
            >
              KIDS
            </a> */}
            <a 
              href="/our-message" 
              className="text-gray-600 hover:text-black transition-colors text-sm tracking-wide"
            >
              OUR MESSAGE
            </a>
            {/* <a 
              href="/about-us" 
              className="text-gray-600 hover:text-black transition-colors text-sm tracking-wide"
            >
              POLICIES
            </a> */}
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-gray-600 hover:text-black"
              onClick={toggleDrawer}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>

          {/* Right Actions */}
          {/* <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-gray-600 hover:text-black"
              onClick={handleSearchClick}
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-600 hover:text-black">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-600 hover:text-black">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-600 hover:text-black">
              <ShoppingBag className="h-5 w-5" />
            </Button>
          </div> */}
        </div>
      </header>

      {/* Spacer when header becomes sticky */}
      {isSticky && <div className="h-16" />}

      {/* Mobile Drawer Overlay */}
      {isDrawerOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden"
          onClick={closeDrawer}
        />
      )}

      {/* Mobile Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 lg:hidden ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-gray-600 hover:text-black"
            onClick={closeDrawer}
          >
            <X className="h-6 w-6" />
          </Button>
        </div>

        {/* Drawer Navigation */}
        <nav className="flex flex-col p-4 space-y-4">
          <Link 
            href="/" 
            className="text-gray-600 hover:text-black transition-colors text-base py-2 border-b border-gray-100"
            onClick={closeDrawer}
          >
            HOME
          </Link>
          <a 
            href="/explore" 
            className="text-gray-600 hover:text-black transition-colors text-base py-2 border-b border-gray-100"
            onClick={closeDrawer}
          >
            EXPLORE
          </a>
          <a 
            href="/search" 
            className="text-gray-600 hover:text-black transition-colors text-base py-2 border-b border-gray-100"
            onClick={closeDrawer}
          >
            SEARCH
          </a>
          <a 
            href="/our-message" 
            className="text-gray-600 hover:text-black transition-colors text-base py-2 border-b border-gray-100"
            onClick={closeDrawer}
          >
            OUR MESSAGE
          </a>
        </nav>

        {/* Drawer Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="text-center">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="h-8 w-auto mx-auto mb-2"
            />
            <p className="text-xs text-gray-500">Smart Way to Shop</p>
          </div>
        </div>
      </div>
    </>
  );
};