import React from 'react';
import { Footer } from '../components/ui/Footer';
import { Header } from '../modules/home/components/Header';

export default function OurMessagePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Our Message
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
            Empowering Smart Shopping Through Unified Discount Discovery
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">

        {/* Mission Statement */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Our Mission
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 leading-relaxed mb-8 text-center">
              We believe that everyone deserves access to great deals and discounts without the hassle of searching across multiple platforms. Our mission is to revolutionize online shopping by creating a unified marketplace where all discounted products from various retailers are consolidated in one convenient location.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center p-6 bg-white rounded-lg shadow-lg">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Targeted Discovery</h3>
                <p className="text-gray-600">Find exactly what you&apos;re looking for with our intelligent search and filtering system.</p>
              </div>
              
              <div className="text-center p-6 bg-white rounded-lg shadow-lg">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Maximum Savings</h3>
                <p className="text-gray-600">Compare prices across retailers to ensure you get the best possible deal.</p>
              </div>
              
              <div className="text-center p-6 bg-white rounded-lg shadow-lg">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Time Efficient</h3>
                <p className="text-gray-600">Save hours of browsing by accessing all deals in one centralized platform.</p>
              </div>
            </div>
          </div>
        </section>

        {/* The Problem We Solve */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              The Problem We Solve
            </h2>
            <div className="w-24 h-1 bg-red-500 mx-auto mb-8"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Shopping Challenges Today</h3>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>Scattered deals across dozens of websites and apps</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>Time-consuming price comparison across platforms</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>Missing out on great deals due to limited visibility</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>Complex navigation and inconsistent user experiences</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>Difficulty tracking price drops and seasonal sales</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-lg">
                <h4 className="text-xl font-bold text-gray-800 mb-4">The Impact</h4>
                <p className="text-gray-700 mb-4">
                  These challenges result in consumers spending more money than necessary and wasting valuable time searching for deals that may not even exist on their preferred platforms.
                </p>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-sm text-gray-600 italic">
                    &ldquo;The average shopper visits 3-5 different websites before making a purchase, often missing better deals elsewhere.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Solution */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Our Solution
            </h2>
            <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-lg">
                <h4 className="text-xl font-bold text-gray-800 mb-4">Unified Platform</h4>
                <p className="text-gray-700 mb-4">
                  We aggregate discounted products from multiple retailers into one comprehensive platform, making it easy to discover and compare deals.
                </p>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-sm text-gray-600 italic">
                    &ldquo;One platform, endless possibilities for savings.&rdquo;
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">How We Make Shopping Better</h3>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Centralized access to all discounted products</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Real-time price comparison across retailers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Intelligent search and filtering capabilities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Personalized deal recommendations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Price drop alerts and notifications</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Why Choose Our Platform
            </h2>
            <div className="w-24 h-1 bg-purple-500 mx-auto mb-8"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-3xl mb-4">🛍️</div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Comprehensive Coverage</h3>
              <p className="text-gray-600 text-sm">Access discounted products from major retailers all in one place</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-3xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Smart Search</h3>
              <p className="text-gray-600 text-sm">Find exactly what you need with our advanced search and filter system</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">User-Friendly</h3>
              <p className="text-gray-600 text-sm">Intuitive interface designed for seamless shopping experience</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Real-Time Updates</h3>
              <p className="text-gray-600 text-sm">Stay updated with the latest deals and price changes</p>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Our Impact
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">50%+</div>
                <p className="text-gray-700">Average savings for our users</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">75%</div>
                <p className="text-gray-700">Reduction in shopping time</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">90%</div>
                <p className="text-gray-700">User satisfaction rate</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">Making Shopping Accessible for Everyone</h3>
              <p className="text-lg leading-relaxed">
                We&apos;re committed to democratizing access to great deals, ensuring that everyone can enjoy the benefits of smart shopping regardless of their budget or technical expertise. Our platform levels the playing field, giving every shopper the tools they need to make informed purchasing decisions.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-12 rounded-lg">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Saving?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of smart shoppers who have discovered the power of unified discount shopping. Start exploring deals today and experience the difference.
            </p>
            <div className="space-x-4">
              <a 
                href="/explore" 
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300"
              >
                Explore Deals
              </a>
              <a 
                href="/search" 
                className="inline-block bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition duration-300"
              >
                Search Products
              </a>
            </div>
          </div>
        </section>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
