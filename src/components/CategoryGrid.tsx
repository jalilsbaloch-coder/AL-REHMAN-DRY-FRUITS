import React, { useState } from 'react';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { Category, Product } from '../types';

interface CategoryGridProps {
  categories: Category[];
  products: Product[];
  onSelectCategory: (categoryId: number) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  products,
  onSelectCategory,
}) => {
  const [filterText, setFilterText] = useState('');

  const filteredCategories = categories.filter(c =>
    c.name.toLowerCase().includes(filterText.toLowerCase()) ||
    c.description?.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <section id="categories-section" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[#29CC29] text-xs font-bold uppercase tracking-widest bg-[#EAF8EA] px-3 py-1 rounded-full border border-[#29CC29]/30 inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#D4A017]" /> 29 Fresh Collections
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#173B2A] mt-2">
            Shop by Category
          </h2>
          <p className="text-[#64748B] text-xs sm:text-sm mt-1">
            Browse our hand-sorted Pakistani dry fruits, mountain nuts, royal dates, and natural seeds.
          </p>
        </div>

        {/* Quick Search within Categories */}
        <div className="relative w-full md:w-64">
          <input
            id="category-search-filter"
            type="text"
            placeholder="Filter categories..."
            value={filterText}
            onChange={e => setFilterText(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-stone-300 rounded-xl text-xs text-[#1F2937] placeholder:text-stone-400 focus:outline-none focus:border-[#29CC29] shadow-xs"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4">
        {filteredCategories.map(cat => {
          const productCount = products.filter(
            p => p.category_id === cat.id && p.status === 'active'
          ).length;

          return (
            <button
              key={cat.id}
              id={`category-card-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className="bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-[#29CC29] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col text-left group cursor-pointer"
            >
              {/* Category Image */}
              <div className="h-28 sm:h-32 overflow-hidden bg-stone-100 relative">
                <img
                  src={cat.image || 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=400&q=80'}
                  alt={cat.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#173B2A]/80 via-transparent to-transparent"></div>
                <span className="absolute bottom-2 left-2 text-[10px] font-bold text-[#29CC29] bg-[#173B2A]/90 px-2 py-0.5 rounded-md">
                  {productCount} {productCount === 1 ? 'Item' : 'Items'}
                </span>
              </div>

              {/* Category Info */}
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-xs sm:text-sm text-[#173B2A] group-hover:text-[#29CC29] transition-colors leading-tight">
                    {cat.name}
                  </h3>
                </div>

                <div className="pt-2 mt-1.5 border-t border-stone-100 flex items-center justify-between text-[11px] font-bold text-[#173B2A] group-hover:text-[#29CC29]">
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
