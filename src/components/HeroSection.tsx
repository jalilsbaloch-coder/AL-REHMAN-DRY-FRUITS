import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, PackageCheck, Banknote, Sparkles } from 'lucide-react';
import heroDryFruitsImg from '../assets/images/hero_dry_fruits_1787393720310.jpg';

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreCategories: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopNow,
  onExploreCategories,
}) => {
  return (
    <div>
      {/* Main E-Commerce Hero Banner */}
      <section className="relative bg-[#F7F7F2] py-12 md:py-18 px-4 sm:px-6 lg:px-8 border-b border-stone-200 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Shopping Focused Left Copy */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF8EA] border border-[#29CC29]/40 text-[#173B2A] text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" /> 100% Pure & Freshly Harvested
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#173B2A] tracking-tight leading-[1.15]">
              Premium Dry Fruits for Every Day Wellness
            </h1>

            <p className="text-[#64748B] text-sm sm:text-base md:text-lg max-w-xl font-normal leading-relaxed">
              Shop fresh almonds, pistachios, cashews, walnuts, royal dates, and artisanal trail blends. Hand-sorted and sealed in airtight moisture-barrier containers.
            </p>

            {/* Shopping Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-shop-now-btn"
                onClick={onShopNow}
                className="px-7 py-3.5 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white font-bold text-sm rounded-xl transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> SHOP NOW
              </button>

              <button
                id="hero-explore-categories-btn"
                onClick={onExploreCategories}
                className="px-7 py-3.5 bg-white hover:bg-[#EAF8EA] text-[#173B2A] font-bold text-sm rounded-xl border-2 border-[#173B2A] transition-all duration-300 shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
              >
                EXPLORE CATEGORIES <ArrowRight className="w-4 h-4 text-[#29CC29]" />
              </button>
            </div>
          </div>

          {/* Large Dry-Fruit Hero Showcase Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-stone-200 bg-white group">
              <img
                src={heroDryFruitsImg}
                alt="AL REHMAN Premium Assorted Dry Fruits"
                referrerPolicy="no-referrer"
                className="w-full h-72 sm:h-88 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#173B2A]/90 via-[#173B2A]/20 to-transparent flex flex-col justify-end p-6 text-white">
                <div className="inline-flex items-center gap-1.5 text-[#29CC29] text-xs font-bold uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" /> Royal Mixed Selection
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  Fresh Harvest Dry Fruit Pack
                </h3>
                <p className="text-xs text-emerald-100 mt-1">
                  Almonds, Cashews, Pistachios, Walnuts & Raisins
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Pillar Fast Trust Strip */}
      <section className="bg-white border-b border-stone-200 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-xs">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F7F2] border border-stone-200">
            <div className="p-2.5 rounded-lg bg-[#EAF8EA] text-[#29CC29]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-[#173B2A]">Nationwide Delivery</div>
              <div className="text-[#64748B] text-[11px]">Reliable doorstep service</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F7F2] border border-stone-200">
            <div className="p-2.5 rounded-lg bg-[#EAF8EA] text-[#29CC29]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-[#173B2A]">100% Pure & Natural</div>
              <div className="text-[#64748B] text-[11px]">No chemical coatings</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F7F2] border border-stone-200">
            <div className="p-2.5 rounded-lg bg-[#EAF8EA] text-[#29CC29]">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-[#173B2A]">Airtight Packaging</div>
              <div className="text-[#64748B] text-[11px]">Moisture-proof sealed</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F7F2] border border-stone-200">
            <div className="p-2.5 rounded-lg bg-[#EAF8EA] text-[#29CC29]">
              <Banknote className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-[#173B2A]">Cash on Delivery</div>
              <div className="text-[#64748B] text-[11px]">Pay upon receiving package</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
