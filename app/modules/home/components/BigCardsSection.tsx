import { Product } from '../../../data/products';
import { smallCardsData } from '../../../data/legoProducts';
import ProductSlideshow from './ProductSlideshow';
import SmallCardsGrid from './SmallCardsGrid';

interface BigCardsSectionProps {
  featuredProducts: Product[];
}

export default function BigCardsSection({ featuredProducts }: BigCardsSectionProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl mb-4">
            Featured LEGO Collections
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto md:text-xl">
            Discover our selection of LEGO sets on hot sale!
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Left Side - Big Slideshow Card */}
          <div className="md:col-span-2 lg:col-span-2 rounded-xl overflow-hidden shadow-lg min-h-[400px] md:min-h-[500px]">
            <ProductSlideshow 
              products={featuredProducts}
              autoPlay={true}
              autoPlayInterval={6000}
            />
          </div>
          
          {/* Right Side - Small Cards Grid */}
          <div className="md:col-span-1 lg:col-span-1 text-sm">
            <SmallCardsGrid cards={smallCardsData} />
          </div>
        </div>
       
      </div>
    </section>
  );
}