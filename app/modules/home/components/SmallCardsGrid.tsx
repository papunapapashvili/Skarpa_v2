import Link from 'next/link';
import FallbackImage from '../../../components/ui/FallbackImage';

interface SmallCard {
  title: string;
  image: string;
  url: string
}

interface SmallCardsGridProps {
  cards: SmallCard[];
}

export default function SmallCardsGrid({ cards }: SmallCardsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white w-full rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer"
        >
          <Link target='_blank' href={card.url}>

          {/* Image Container */}
          <div className="relative h-48 overflow-hidden">
            <FallbackImage
              src={card.image}
              alt={card.title}
              width={300}
              height={192}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              category="Toys"
            />
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-2">
              <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-gray-700 transition-colors">
                {card.title}
              </h3>
            </div>
            
            {/* Action Indicator */}
              <div className="mt-4 flex items-center text-gray-400 group-hover:text-gray-600 transition-colors">
                <span className="text-xs font-medium">Explore</span>
                <svg className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
          </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
