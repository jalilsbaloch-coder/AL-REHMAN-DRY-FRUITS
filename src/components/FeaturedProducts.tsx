import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface FeaturedProductsProps {
  products: Product[];
  onAddToCart: (product: Product, quantity?: number) => void;
  onQuickView: (product: Product) => void;
  onViewAll: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  onAddToCart,
  onQuickView,
  onViewAll,
}) => {
  const featuredList = products.filter(p => p.status === 'active').slice(0, 8);

  return (
    <section className="py-14 bg-[#EAF8EA]/40 px-4 sm:px-6 lg:px-8 border-y border-stone-200">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[#29CC29] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-[#29CC29]/30 shadow-xs">
              Top Picks
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#173B2A] mt-2">
              Featured Dry Fruits
            </h2>
            <p className="text-[#64748B] text-xs sm:text-sm mt-1">
              Shop our fresh selection of dry fruits and nuts.
            </p>
          </div>

          <button
            id="view-all-featured-btn"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#173B2A] hover:text-[#29CC29] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>View Complete Store Catalog</span>
            <ChevronRight className="w-4 h-4 text-[#29CC29]" />
          </button>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {featuredList.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
