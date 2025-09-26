'use client'

import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              {/* <img 
                src="/logo.png" 
                alt="Skarpa Logo" 
                className="h-20 w-auto"
              /> */}
              <span className="text-xl font-bold text-gray-900">Skarpa</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your ultimate destination for amazing deals and discounts. 
              We help you find the best prices on premium products every day.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/" 
                  className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <a 
                  href="/explore" 
                  className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                >
                  Explore Products
                </a>
              </li>
              <li>
                <a 
                  href="/search" 
                  className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                >
                  Search
                </a>
              </li>
              <li>
                <a 
                  href="/our-message" 
                  className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                >
                  Our Message
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Categories</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="/explore?category=electronics" 
                  className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                >
                  Electronics
                </a>
              </li>
              <li>
                <a 
                  href="/explore?category=toys" 
                  className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                >
                  Toys & Games
                </a>
              </li>
              <li>
                <a 
                  href="/explore?category=home" 
                  className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                >
                  Home & Garden
                </a>
              </li>
              <li>
                <a 
                  href="/explore?category=fashion" 
                  className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                >
                  Fashion
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600 text-sm">skarpadiscount@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600 text-sm">+995 595 00 58 70</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                <span className="text-gray-600 text-sm">
                  Tbilisi, Georgia<br />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-600 text-sm">
              © 2025 Skarpa. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <a 
                href="#" 
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
              >
                Terms of Service
              </a>
              <a 
                href="#" 
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
