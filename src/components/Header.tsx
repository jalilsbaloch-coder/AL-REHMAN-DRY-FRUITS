import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, User as UserIcon, Sparkles, ChevronDown, LogOut } from 'lucide-react';
import { Category, User } from '../types';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: any) => void;
  cartCount: number;
  categories: Category[];
  onSelectCategory: (catId: number | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onPerformSearch: () => void;
  currentUser: User | null;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  cartCount,
  categories,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onPerformSearch,
  currentUser,
  onOpenAuth,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPerformSearch();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#173B2A] text-white border-b border-emerald-900/80 shadow-lg">
      {/* Top Header Row: Logo, Search Bar, Cart & Account */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          id="brand-logo-btn"
          onClick={() => {
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer flex-shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-[#29CC29] text-[#173B2A] flex items-center justify-center font-serif font-black text-xl shadow-md group-hover:scale-105 transition-transform duration-200">
            AR
          </div>
          <div>
            <span className="block text-lg sm:text-xl md:text-2xl font-serif font-bold tracking-tight text-white leading-none">
              AL REHMAN DRY FRUITS
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#29CC29] font-bold flex items-center gap-1 mt-0.5">
              <Sparkles className="w-2.5 h-2.5 text-[#D4A017]" /> Pure Natural Harvest
            </span>
          </div>
        </button>

        {/* Center: Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex flex-1 max-w-lg mx-4 relative items-center"
        >
          <div className="relative w-full">
            <input
              id="header-search-input"
              type="text"
              placeholder="Search almonds, pistachios, cashews, dates..."
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-24 py-2.5 bg-white text-[#1F2937] placeholder:text-stone-400 text-xs rounded-xl border border-emerald-900 focus:outline-none focus:ring-2 focus:ring-[#29CC29] focus:border-[#29CC29] shadow-inner"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <button
              id="header-search-submit-btn"
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-[#29CC29] hover:bg-[#22b322] text-[#173B2A] rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              Search
            </button>
          </div>
        </form>

        {/* Right Actions: Account & Cart */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Customer Account / Login */}
          {currentUser ? (
            <div className="hidden sm:flex items-center gap-2">
              <button
                id="header-account-btn"
                onClick={() => onNavigate('account')}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  currentPage === 'account'
                    ? 'bg-[#29CC29] text-[#173B2A] font-bold shadow-sm'
                    : 'text-emerald-100 hover:text-white hover:bg-white/10'
                }`}
                title="My Customer Account"
              >
                <UserIcon className="w-4 h-4 text-[#29CC29]" />
                <span className="max-w-[110px] truncate">{currentUser.name.split(' ')[0]}</span>
              </button>
            </div>
          ) : (
            <button
              id="header-login-btn"
              onClick={() => onOpenAuth('login')}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-100 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer border border-emerald-700/50"
              title="Customer Login"
            >
              <UserIcon className="w-4 h-4 text-[#29CC29]" />
              <span>Login</span>
            </button>
          )}

          {/* Prominent Cart Button */}
          <button
            id="header-cart-btn"
            onClick={() => onNavigate('cart')}
            className="relative flex items-center gap-2 px-4 py-2.5 bg-[#29CC29] hover:bg-[#22b322] text-[#173B2A] rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 group cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#173B2A] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Cart</span>
            <span className="bg-[#173B2A] text-white font-extrabold text-xs px-2 py-0.5 rounded-full shadow-inner min-w-[20px] text-center">
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar (under logo on small screens) */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearchSubmit} className="relative w-full">
          <input
            id="mobile-header-search-input"
            type="text"
            placeholder="Search dry fruits, dates, nuts..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-20 py-2 bg-white text-[#1F2937] placeholder:text-stone-400 text-xs rounded-xl border border-emerald-900 focus:outline-none focus:ring-2 focus:ring-[#29CC29]"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 bg-[#29CC29] text-[#173B2A] rounded-lg text-xs font-bold cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>

      {/* Desktop Secondary Navigation Bar */}
      <div className="hidden md:block bg-[#112d20] border-t border-emerald-900/60 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-1.5 text-xs font-semibold">
          <nav className="flex items-center gap-1">
            <button
              id="nav-home-btn"
              onClick={() => onNavigate('home')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                currentPage === 'home'
                  ? 'text-[#29CC29] font-bold bg-white/10'
                  : 'text-stone-200 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </button>

            <button
              id="nav-products-btn"
              onClick={() => {
                onSelectCategory('all');
                onNavigate('products');
              }}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                currentPage === 'products'
                  ? 'text-[#29CC29] font-bold bg-white/10'
                  : 'text-stone-200 hover:text-white hover:bg-white/5'
              }`}
            >
              Shop All Dry Fruits
            </button>

            {/* Categories Dropdown */}
            <div className="relative">
              <button
                id="nav-categories-dropdown-btn"
                onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                onMouseEnter={() => setCategoryDropdownOpen(true)}
                className="px-3 py-1.5 text-stone-200 hover:text-white hover:bg-white/5 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>Categories</span>
                <ChevronDown className="w-3 h-3 text-[#29CC29]" />
              </button>

              {categoryDropdownOpen && (
                <div
                  onMouseLeave={() => setCategoryDropdownOpen(false)}
                  className="absolute left-0 top-full mt-1 w-64 bg-[#173B2A] border border-emerald-800 rounded-2xl shadow-2xl p-2 z-50 grid grid-cols-1 gap-1"
                >
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onSelectCategory(cat.id);
                        onNavigate('products');
                        setCategoryDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-stone-200 hover:text-[#29CC29] hover:bg-white/10 transition-colors flex items-center justify-between text-xs cursor-pointer"
                    >
                      <span className="font-medium">{cat.name}</span>
                      <span className="text-[10px] bg-black/20 px-2 py-0.5 rounded-md text-emerald-200">
                        {cat.name}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              id="nav-about-btn"
              onClick={() => onNavigate('about')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                currentPage === 'about'
                  ? 'text-[#29CC29] font-bold bg-white/10'
                  : 'text-stone-200 hover:text-white hover:bg-white/5'
              }`}
            >
              About Us
            </button>

            <button
              id="nav-gallery-btn"
              onClick={() => onNavigate('gallery')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                currentPage === 'gallery'
                  ? 'text-[#29CC29] font-bold bg-white/10'
                  : 'text-stone-200 hover:text-white hover:bg-white/5'
              }`}
            >
              Gallery
            </button>

            <button
              id="nav-contact-btn"
              onClick={() => onNavigate('contact')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                currentPage === 'contact'
                  ? 'text-[#29CC29] font-bold bg-white/10'
                  : 'text-stone-200 hover:text-white hover:bg-white/5'
              }`}
            >
              Contact
            </button>
          </nav>

          <div className="text-emerald-300 text-[11px] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#29CC29] animate-pulse"></span>
            <span>Official Store • Sourced Direct from Orchards</span>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#112d20] border-t border-emerald-900 px-4 py-4 space-y-2 shadow-2xl">
          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left py-2.5 px-3 rounded-xl text-xs font-bold ${
              currentPage === 'home' ? 'text-[#29CC29] bg-white/10' : 'text-stone-200'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => {
              onSelectCategory('all');
              onNavigate('products');
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left py-2.5 px-3 rounded-xl text-xs font-bold ${
              currentPage === 'products' ? 'text-[#29CC29] bg-white/10' : 'text-stone-200'
            }`}
          >
            Shop All Dry Fruits
          </button>
          <div className="py-2 border-y border-emerald-900/60 my-1 space-y-1">
            <div className="text-[11px] text-emerald-400 font-bold px-3 uppercase tracking-wider">
              Browse Categories
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    onNavigate('products');
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-xs py-1.5 px-3 text-stone-300 hover:text-white hover:bg-white/5 rounded-lg"
                >
                  • {cat.name}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              onNavigate('about');
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left py-2 px-3 rounded-xl text-xs font-semibold ${
              currentPage === 'about' ? 'text-[#29CC29] bg-white/10' : 'text-stone-200'
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => {
              onNavigate('gallery');
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left py-2 px-3 rounded-xl text-xs font-semibold ${
              currentPage === 'gallery' ? 'text-[#29CC29] bg-white/10' : 'text-stone-200'
            }`}
          >
            Gallery
          </button>
          <button
            onClick={() => {
              onNavigate('contact');
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left py-2 px-3 rounded-xl text-xs font-semibold ${
              currentPage === 'contact' ? 'text-[#29CC29] bg-white/10' : 'text-stone-200'
            }`}
          >
            Contact
          </button>

          {/* Customer Auth in Mobile Drawer */}
          <div className="border-t border-emerald-900/60 pt-2 mt-2">
            {currentUser ? (
              <div className="space-y-1">
                <button
                  onClick={() => {
                    onNavigate('account');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 w-full text-left py-2 px-3 rounded-xl text-xs font-bold ${
                    currentPage === 'account' ? 'text-[#29CC29] bg-white/10' : 'text-emerald-200'
                  }`}
                >
                  <UserIcon className="w-4 h-4 text-[#29CC29]" />
                  <span>My Account ({currentUser.name})</span>
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 w-full text-left py-1.5 px-3 rounded-xl text-xs text-rose-300 hover:text-rose-200"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth('login');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 w-full text-left py-2 px-3 rounded-xl text-xs font-bold text-[#29CC29] bg-white/5 hover:bg-white/10"
              >
                <UserIcon className="w-4 h-4 text-[#29CC29]" />
                <span>Customer Login / Register</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
