import React from 'react';
import { ShieldCheck, Award, Heart, Sparkles, Truck, PackageCheck, Users } from 'lucide-react';
import mixedDryFruitsImg from '../assets/images/mixed_dry_fruits_pack_1787546052937.jpg';

interface AboutViewProps {
  onShopNow: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onShopNow }) => {
  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header Banner */}
      <div className="bg-[#173B2A] text-white rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-xl border border-emerald-900">
        <span className="text-[#29CC29] text-xs font-bold uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-[#29CC29]/30">
          Our Heritage & Passion
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
          About AL REHMAN DRY FRUITS
        </h1>
        <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl mx-auto leading-relaxed">
          Bringing premium regional dry fruits, wholesome nuts, and royal dates from orchards directly to families across Pakistan.
        </p>
      </div>

      {/* Story & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="text-[#29CC29] text-xs font-bold uppercase tracking-widest bg-[#EAF8EA] px-3 py-1 rounded-full border border-[#29CC29]/30">
            Hand-Sorted Purity
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#173B2A]">
            Direct Sourcing from Mountain Orchards
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
            Founded with a commitment to pure, unadulterated nutrition, <strong>AL REHMAN DRY FRUITS</strong> partners with certified growers in Quetta, Hunza, Skardu, and premium international origins. Every batch undergoes strict moisture testing and manual inspection before packaging.
          </p>
          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
            We reject synthetic shining oils, artificial glazes, and excessive preservatives. What you enjoy is pure, wholesome dry fruit in its natural form.
          </p>

          <div className="pt-2">
            <button
              onClick={onShopNow}
              className="px-6 py-3 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white font-bold text-xs rounded-xl transition-all duration-300 shadow-md cursor-pointer"
            >
              Explore Our Harvest Catalog
            </button>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-xl border border-stone-200 h-80 bg-stone-100">
          <img
            src={mixedDryFruitsImg}
            alt="Hand Sorted Premium Dry Fruits"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* 3 Core Quality Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#EAF8EA] text-[#29CC29] flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-base text-[#173B2A]">Grade-A Sorting</h3>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Each batch is screened for uniform kernel size, complete shells, and optimum oil retention.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#EAF8EA] text-[#29CC29] flex items-center justify-center">
            <PackageCheck className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-base text-[#173B2A]">Airtight Protection</h3>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Sealed in moisture-barrier food-grade packs to preserve crunchiness and prevent rancidity.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#EAF8EA] text-[#29CC29] flex items-center justify-center">
            <Truck className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-base text-[#173B2A]">Nationwide Delivery</h3>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Reliable door-to-door courier dispatch across all major cities and towns in Pakistan.
          </p>
        </div>
      </div>
    </div>
  );
};
