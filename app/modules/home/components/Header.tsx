'use client'

import { useState, useEffect } from "react";
import { X, Menu, Search } from "lucide-react";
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
  const [searchQuery, setSearchQuery] = useState("");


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

  // const handleSearch = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (searchQuery.trim()) {
  //     router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  //   }
  // };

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
        className={`bg-gray-900 transition-all duration-200 ${
          isSticky ? "fixed top-0 left-0 right-0 z-50 shadow-sm" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 h-full w-[100px]">
              <img 
                src="/logo.png" 
                alt="Logo" 
                className="h-full w-full"
                width={100}
                height={100}
              />
            </Link>

            {/* Search Bar - Amazon Style */}
            {/* <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden md:flex">
              <div className="flex w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="flex-1 px-4 py-2 rounded-l-md border-none focus:outline-none text-gray-900"
                />
                <button
                  type="submit"
                  className="bg-orange-400 hover:bg-orange-500 px-4 py-2 rounded-r-md transition-colors"
                >
                  <Search className="h-5 w-5 text-gray-900" />
                </button>
              </div>
            </form> */}

            {/* Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-6">
              <Link 
                href="/" 
                className="text-white hover:text-black-400 transition-colors text-sm font-medium"
              >
                Home
              </Link>
              <a 
                href="/explore" 
                className="text-white hover:text-black-400 transition-colors text-sm font-medium"
              >
                Explore
              </a>
              <a 
                href="/our-message" 
                className="text-white hover:text-black-400 transition-colors text-sm font-medium"
              >
                About
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:text-orange-400"
                onClick={toggleDrawer}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          {/* <form onSubmit={handleSearch} className="md:hidden mt-3">
            <div className="flex w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="flex-1 px-4 py-2 rounded-l-md border-none focus:outline-none text-gray-900"
              />
              <button
                type="submit"
                className="bg-orange-400 hover:bg-orange-500 px-4 py-2 rounded-r-md transition-colors"
              >
                <Search className="h-5 w-5 text-gray-900" />
              </button>
            </div>
          </form> */}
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
            className="text-gray-700 hover:text-orange-500 transition-colors text-base py-2 border-b border-gray-100"
            onClick={closeDrawer}
          >
            Home
          </Link>
          <a 
            href="/explore" 
            className="text-gray-700 hover:text-orange-500 transition-colors text-base py-2 border-b border-gray-100"
            onClick={closeDrawer}
          >
            Explore
          </a>
          <a 
            href="/search" 
            className="text-gray-700 hover:text-orange-500 transition-colors text-base py-2 border-b border-gray-100"
            onClick={closeDrawer}
          >
            Search
          </a>
          <a 
            href="/our-message" 
            className="text-gray-700 hover:text-orange-500 transition-colors text-base py-2 border-b border-gray-100"
            onClick={closeDrawer}
          >
            About Us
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