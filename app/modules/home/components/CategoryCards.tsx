'use client';

import { ShoppingBag, Smartphone, Home, Gamepad2, Shirt, Package } from 'lucide-react';

const categories = [
  { 
    name: 'Electronics', 
    icon: Smartphone, 
    link: '/explore?category=Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop'
  },
  { 
    name: 'Fashion', 
    icon: Shirt, 
    link: '/explore?category=Fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop'
  },
  { 
    name: 'Home & Garden', 
    icon: Home, 
    link: '/explore?category=Home%20%26%20Garden',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=300&fit=crop'
  },
  { 
    name: 'Toys & Games', 
    icon: Gamepad2, 
    link: '/explore?category=Toys',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=300&fit=crop'
  },
];

export default function CategoryCards() {
  return (
    <div className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <a
                key={category.name}
                href={category.link}
                className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200"
              >
                <div className="relative h-32 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon className="w-16 h-16 text-gray-600 group-hover:text-black transition-colors" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-gray-900 text-center group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

