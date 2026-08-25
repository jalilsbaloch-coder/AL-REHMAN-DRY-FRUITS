import React from 'react';
import { Mail, Phone, MapPin, Sparkles, ShieldCheck, Heart, User as UserIcon } from 'lucide-react';
import { Category, User } from '../types';

interface FooterProps {
  categories: Category[];
  onNavigate: (page: any) => void;
  onSelectCategory: (catId: number) => void;
  currentUser?: User | null;
  onOpenAuth?: (mode?: 'login' | 'register') => void;
}

export const Footer: React.FC<FooterProps> = ({
  categories,
  onNavigate,
  onSelectCategory,
  currentUser,
  onOpenAuth,
}) => {
  return (
    <footer className="bg-[#173B2A] text-white border-t border-emerald-900/80 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#29CC29] text-[#173B2A] flex items-center justify-center font-serif font-black text-xl shadow-md">
                AR
              </div>
              <div>
                <span className="block text-lg font-serif font-bold text-white leading-tight">
                  AL REHMAN DRY FRUITS
                </span>
                <span className="text-[10px] text-[#29CC29] font-bold uppercase tracking-widest block">
                  Natural Premium Harvest
                </span>
              </div>
            </div>

            <p className="text-xs text-emerald-200 leading-relaxed">
              Wholesome, mountain-harvested dry fruits, nuts, seeds, and royal dates delivered fresh in airtight moisture-barrier packs across Pakistan.
            </p>

            <div className="text-xs text-[#29CC29] font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> 100% Unadulterated Natural Goodness
            </div>
          </div>

          {/* Col 2: Quick Store Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#29CC29] uppercase tracking-widest font-sans">
              Store Navigation
            </h3>
            <ul className="space-y-2 text-xs text-stone-200">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#29CC29] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="hover:text-[#29CC29] transition-colors cursor-pointer"
                >
                  Shop All Dry Fruits
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#29CC29] transition-colors cursor-pointer"
                >
                  About Our Quality
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-[#29CC29] transition-colors cursor-pointer"
                >
                  Store & Harvest Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#29CC29] transition-colors cursor-pointer"
                >
                  Contact & Inquiries
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('cart')}
                  className="hover:text-[#29CC29] transition-colors cursor-pointer"
                >
                  Shopping Cart
                </button>
              </li>
              <li>
                {currentUser ? (
                  <button
                    onClick={() => onNavigate('account')}
                    className="hover:text-[#29CC29] transition-colors cursor-pointer font-semibold text-emerald-300"
                  >
                    My Account ({currentUser.name})
                  </button>
                ) : (
                  <button
                    onClick={() => (onOpenAuth ? onOpenAuth('login') : onNavigate('account'))}
                    className="hover:text-[#29CC29] transition-colors cursor-pointer text-emerald-300"
                  >
                    Customer Sign In
                  </button>
                )}
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Categories */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#29CC29] uppercase tracking-widest font-sans">
              Popular Categories
            </h3>
            <ul className="space-y-2 text-xs text-stone-200">
              {categories.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onNavigate('products');
                    }}
                    className="hover:text-[#29CC29] transition-colors cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Verified Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#29CC29] uppercase tracking-widest font-sans">
              Store Contact
            </h3>
            <div className="space-y-2.5 text-xs text-emerald-200">
              <div>
                <span className="text-emerald-400 block text-[11px]">Representative</span>
                <span className="text-white font-bold">Jalil Rehman</span>
              </div>
              <div>
                <span className="text-emerald-400 block text-[11px]">Email Address</span>
                <a
                  href="mailto:jalilrbaloch73@gmail.com"
                  className="text-white hover:text-[#29CC29] transition-colors"
                >
                  jalilrbaloch73@gmail.com
                </a>
              </div>
              <div>
                <span className="text-emerald-400 block text-[11px]">Phone & WhatsApp</span>
                <a
                  href="tel:+923212907361"
                  className="text-white hover:text-[#29CC29] transition-colors"
                >
                  0321-2907361
                </a>
              </div>
              <div>
                <span className="text-emerald-400 block text-[11px]">Payment</span>
                <span className="text-white font-bold">Cash on Delivery (COD)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Copyright */}
        <div className="pt-6 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-300/80">
          <div>
            © {new Date().getFullYear()} <strong>AL REHMAN DRY FRUITS</strong>. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <button
                id="footer-account-btn"
                onClick={() => onNavigate('account')}
                className="text-emerald-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer bg-white/5 px-3 py-1 rounded-lg"
              >
                <UserIcon className="w-3.5 h-3.5 text-[#29CC29]" /> My Account
              </button>
            ) : (
              <button
                id="footer-login-btn"
                onClick={() => (onOpenAuth ? onOpenAuth('login') : onNavigate('account'))}
                className="text-emerald-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer bg-white/5 px-3 py-1 rounded-lg"
              >
                <UserIcon className="w-3.5 h-3.5 text-[#29CC29]" /> Customer Login
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
