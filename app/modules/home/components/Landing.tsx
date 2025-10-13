'use client';

import { Search } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface LandingProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export const Landing = ({ searchTerm, onSearchChange }: LandingProps) => {
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <section className="relative h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-16 h-16 sm:w-24 sm:h-24 bg-gray-300 rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 sm:w-20 sm:h-20 bg-gray-300 rounded-full"></div>
        <div className="absolute bottom-24 left-16 w-20 h-20 sm:w-28 sm:h-28 bg-gray-300 rounded-full"></div>
        <div className="absolute bottom-12 right-10 w-14 h-14 sm:w-20 sm:h-20 bg-gray-300 rounded-full"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center w-full max-w-6xl mx-auto px-4">
        {/* Search Bar Container */}
        <div className="relative flex-1 max-w-2xl w-full">
          <form onSubmit={handleSearch} className="relative">
            <div className="flex items-center bg-white rounded-full shadow-lg border border-gray-200 overflow-hidden">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="flex-1 px-4 py-3 sm:px-6 sm:py-4 text-base sm:text-lg bg-transparent border-none outline-none placeholder-gray-400"
              />
              <Button
                type="submit"
                variant="default"
                size="lg"
                className="rounded-full m-1 px-4 sm:px-8"
              >
                <Search className="h-5 w-5 mr-0 sm:mr-2" />
                <span className="hidden sm:inline">Search</span>
              </Button>
            </div>
          </form>

          {/* Search Suggestions */}
          <div className="mt-4 text-center">
            <p className="text-gray-600 text-sm">
              Popular: <span className="text-gray-400">Electronics</span> •
              <span className="text-gray-400"> Fashion</span> •
              <span className="text-gray-400"> Home & Garden</span>
            </p>
          </div>
        </div>

        {/* Foxy Image */}
        <div className="relative mt-8 lg:mt-0 lg:ml-8">
          <Image
            src="/Foxy.png"
            alt="Foxy"
            className="h-48 sm:h-64 md:h-72 lg:h-96 w-auto object-contain drop-shadow-lg"
            width={384}
            height={384}
          />
          {/* Floating elements around Foxy */}
          <div className="absolute -top-3 -right-3 w-5 h-5 sm:w-8 sm:h-8 bg-yellow-400 rounded-full animate-bounce"></div>
          <div className="absolute -bottom-3 -left-3 w-4 h-4 sm:w-6 sm:h-6 bg-pink-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};
