import React, { useState } from 'react';
import { Search, Filter, X, ShoppingBag, SlidersHorizontal, Check } from 'lucide-react';
import { Product, Category } from '../types';
import { ProductCard } from './ProductCard';

interface ShopCatalogProps {
  products: Product[];
  categories: Category[];
  selectedCategory: number | 'all';
  onSelectCategory: (catId: number | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'name' | 'stock-high';
  onSortChange: (sort: 'featured' | 'price-low' | 'price-high' | 'name' | 'stock-high') => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onQuickView: (product: Product) => void;
}

export const ShopCatalog: React.FC<ShopCatalogProps> = ({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onAddToCart,
  onQuickView,
}) => {
  const [priceRange, setPriceRange] = useState<'all' | 'under-1000' | '1000-2000' | 'over-2000'>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter products
  const filteredProducts = products.filter(product => {
    if (product.status !== 'active') return false;

    // Category filter
    if (selectedCategory !== 'all' && product.category_id !== selectedCategory) {
      return false;
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchCat = product.category_name?.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }

    // Price range filter
    if (priceRange === 'under-1000' && product.price >= 1000) return false;
    if (priceRange === '1000-2000' && (product.price < 1000 || product.price > 2000)) return false;
    if (priceRange === 'over-2000' && product.price <= 2000) return false;

    // In stock filter
    if (inStockOnly && product.stock_quantity <= 0) return false;

    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'stock-high') return b.stock_quantity - a.stock_quantity;
    return 0; // 'featured' keep original catalog order
  });

  const handleResetFilters = () => {
    onSelectCategory('all');
    onSearchChange('');
    setPriceRange('all');
    setInStockOnly(false);
    onSortChange('featured');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    priceRange !== 'all' ||
    inStockOnly;

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      {/* Top Header & Mobile Filter Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#173B2A]">
            Shop All Dry Fruits
          </h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Showing {sortedProducts.length} authentic dry fruit items from our harvest catalog
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Filter Button */}
          <button
            id="mobile-filters-toggle-btn"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden px-4 py-2 bg-white border border-stone-300 rounded-xl text-xs font-bold text-[#173B2A] flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#29CC29]" />
            <span>Filters {hasActiveFilters && '(Active)'}</span>
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs text-[#64748B] font-medium">Sort by:</span>
            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={e => onSortChange(e.target.value as any)}
              className="px-3.5 py-2 bg-white border border-stone-300 rounded-xl text-xs focus:outline-none focus:border-[#29CC29] focus:ring-2 focus:ring-[#29CC29]/20 text-[#1F2937] font-semibold cursor-pointer shadow-xs"
            >
              <option value="featured">Featured Catalog</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Product Name (A–Z)</option>
              <option value="stock-high">Highest Stock</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Layout: Filter Sidebar (Left) + Products Grid (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Filter Sidebar (Desktop & Mobile Drawer) */}
        <aside
          className={`lg:col-span-3 space-y-6 ${
            mobileFilterOpen ? 'block' : 'hidden lg:block'
          } bg-white p-5 rounded-3xl border border-stone-200 shadow-sm h-fit`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2 font-serif font-bold text-sm text-[#173B2A]">
              <Filter className="w-4 h-4 text-[#29CC29]" />
              <span>Filter Catalog</span>
            </div>
            {hasActiveFilters && (
              <button
                id="reset-filters-btn"
                onClick={handleResetFilters}
                className="text-[11px] text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
              >
                Reset All
              </button>
            )}
          </div>

          {/* 1. Search Within Catalog */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#173B2A]">Search Keyword</label>
            <div className="relative">
              <input
                id="shop-search-input"
                type="text"
                placeholder="Search almonds, dates..."
                value={searchQuery}
                onChange={e => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-7 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
              />
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* 2. Categories Filter */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <label className="block text-xs font-bold text-[#173B2A]">Categories</label>
            <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
              <button
                onClick={() => onSelectCategory('all')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#173B2A] text-[#29CC29]'
                    : 'text-[#64748B] hover:bg-[#EAF8EA] hover:text-[#173B2A]'
                }`}
              >
                <span>All Categories</span>
                <span className="text-[10px] opacity-80">
                  {products.filter(p => p.status === 'active').length}
                </span>
              </button>

              {categories.map(cat => {
                const count = products.filter(
                  p => p.category_id === cat.id && p.status === 'active'
                ).length;
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    id={`filter-category-${cat.id}`}
                    onClick={() => onSelectCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#173B2A] text-[#29CC29]'
                        : 'text-[#64748B] hover:bg-[#EAF8EA] hover:text-[#173B2A]'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] opacity-80">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Price Filter */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <label className="block text-xs font-bold text-[#173B2A]">Price Range</label>
            <div className="space-y-1.5 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-[#1F2937]">
                <input
                  type="radio"
                  name="price-filter"
                  checked={priceRange === 'all'}
                  onChange={() => setPriceRange('all')}
                  className="accent-[#29CC29]"
                />
                <span>All Prices</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-[#1F2937]">
                <input
                  type="radio"
                  name="price-filter"
                  checked={priceRange === 'under-1000'}
                  onChange={() => setPriceRange('under-1000')}
                  className="accent-[#29CC29]"
                />
                <span>Under Rs. 1,000</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-[#1F2937]">
                <input
                  type="radio"
                  name="price-filter"
                  checked={priceRange === '1000-2000'}
                  onChange={() => setPriceRange('1000-2000')}
                  className="accent-[#29CC29]"
                />
                <span>Rs. 1,000 – Rs. 2,000</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-[#1F2937]">
                <input
                  type="radio"
                  name="price-filter"
                  checked={priceRange === 'over-2000'}
                  onChange={() => setPriceRange('over-2000')}
                  className="accent-[#29CC29]"
                />
                <span>Over Rs. 2,000</span>
              </label>
            </div>
          </div>

          {/* 4. In Stock Filter */}
          <div className="pt-2 border-t border-stone-100">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#173B2A]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={e => setInStockOnly(e.target.checked)}
                className="rounded accent-[#29CC29]"
              />
              <span>In Stock Items Only</span>
            </label>
          </div>
        </aside>

        {/* Product Grid Area (Right) */}
        <main className="lg:col-span-9 space-y-6">
          {sortedProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm space-y-4">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
              <h3 className="font-serif font-bold text-lg text-[#173B2A]">
                No Dry Fruits Found
              </h3>
              <p className="text-xs text-[#64748B] max-w-sm mx-auto">
                No items match your active filters or search terms. Please reset the filters to view our full collection.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
              {sortedProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
