import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck, PackageCheck, Truck, CheckCircle2, Phone, Mail, User } from 'lucide-react';
import { GalleryItem } from '../types';
import mixedDryFruitsImg from '../assets/images/mixed_dry_fruits_pack_1787546052937.jpg';

interface HomeSectionsProps {
  gallery: GalleryItem[];
  onShopAll: () => void;
  onLearnMoreAbout: () => void;
  onViewGallery: () => void;
  onContactUs: () => void;
}

export const HomeSections: React.FC<HomeSectionsProps> = ({
  gallery,
  onShopAll,
  onLearnMoreAbout,
  onViewGallery,
  onContactUs,
}) => {
  const previewGallery = gallery.slice(0, 4);

  return (
    <div className="space-y-16 py-10">
      {/* 1. Shopping Promotional Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#173B2A] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden border border-emerald-900 shadow-xl">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="text-[#29CC29] text-xs font-bold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-[#29CC29]/30">
              Fresh Daily Harvest
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight">
              Stock Up on Your Favorites
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed max-w-xl">
              Explore our complete dry-fruit collection. Every batch is naturally dried, hand-sorted for uniform size, and sealed in food-grade airtight containers.
            </p>
            <div className="pt-2">
              <button
                id="promo-shop-all-btn"
                onClick={onShopAll}
                className="px-6 py-3.5 bg-[#29CC29] hover:bg-white text-[#173B2A] font-bold text-xs sm:text-sm rounded-xl transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> SHOP ALL PRODUCTS
              </button>
            </div>
          </div>

          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-20 lg:opacity-30 pointer-events-none hidden sm:block">
            <img
              src={mixedDryFruitsImg}
              alt="Dry Fruit Harvest"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Compact Trust Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-center sm:text-left">
          <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EAF8EA] text-[#29CC29] flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-sm text-[#173B2A]">Quality Selection</h3>
            <p className="text-xs text-[#64748B] mt-1">Carefully sorted Grade-A whole kernels.</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EAF8EA] text-[#29CC29] flex items-center justify-center mb-3">
              <PackageCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-sm text-[#173B2A]">Secure Packaging</h3>
            <p className="text-xs text-[#64748B] mt-1">Airtight moisture-barrier protection.</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EAF8EA] text-[#29CC29] flex items-center justify-center mb-3">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-sm text-[#173B2A]">Nationwide Delivery</h3>
            <p className="text-xs text-[#64748B] mt-1">Dispatched promptly across Pakistan.</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EAF8EA] text-[#29CC29] flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-sm text-[#173B2A]">Easy Ordering</h3>
            <p className="text-xs text-[#64748B] mt-1">Simple Cash on Delivery checkout.</p>
          </div>
        </div>
      </section>

      {/* 3. Compact About Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-stone-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[#29CC29] text-xs font-bold uppercase tracking-widest bg-[#EAF8EA] px-3 py-0.5 rounded-full border border-[#29CC29]/30">
              Our Heritage
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#173B2A]">
              About AL REHMAN DRY FRUITS
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              We source wholesome, nutrient-dense dry fruits and nuts directly from trusted regional orchards. Packed fresh in airtight hygienic packaging to maintain exceptional crispness and natural flavor for your family.
            </p>
          </div>

          <button
            id="home-about-learn-more-btn"
            onClick={onLearnMoreAbout}
            className="px-6 py-3 bg-white hover:bg-[#EAF8EA] text-[#173B2A] font-bold text-xs rounded-xl border-2 border-[#173B2A] transition-all flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            Learn More <ArrowRight className="w-4 h-4 text-[#29CC29]" />
          </button>
        </div>
      </section>

      {/* 4. Store Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-3">
          <div>
            <span className="text-[#29CC29] text-xs font-bold uppercase tracking-widest bg-[#EAF8EA] px-3 py-0.5 rounded-full border border-[#29CC29]/30">
              Visual Showcase
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#173B2A] mt-1">
              From Our Store
            </h3>
          </div>

          <button
            id="home-view-gallery-btn"
            onClick={onViewGallery}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#173B2A] hover:text-[#29CC29] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>View Complete Gallery</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#29CC29]" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {previewGallery.map(item => (
            <div
              key={item.id}
              className="h-44 sm:h-52 rounded-2xl overflow-hidden border border-stone-200 shadow-sm relative group bg-stone-100"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#173B2A]/90 via-transparent to-transparent flex items-end p-3">
                <span className="text-white text-xs font-semibold font-serif line-clamp-1">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Compact Contact CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EAF8EA] border border-[#29CC29]/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-serif font-bold text-[#173B2A]">
              Need Bulk or Custom Gift Packaging?
            </h3>
            <p className="text-xs text-[#64748B]">
              Contact Representative Jalil Rehman for wholesale inquiries and event orders across Pakistan.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-[#173B2A] pt-1 font-semibold">
              <a href="mailto:jalilrbaloch73@gmail.com" className="flex items-center gap-1.5 hover:text-[#29CC29] transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#29CC29]" /> jalilrbaloch73@gmail.com
              </a>
              <a href="tel:+923212907361" className="flex items-center gap-1.5 hover:text-[#29CC29] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#29CC29]" /> 0321-2907361
              </a>
            </div>
          </div>

          <button
            id="home-contact-btn"
            onClick={onContactUs}
            className="px-6 py-3 bg-[#173B2A] hover:bg-[#29CC29] text-white hover:text-[#173B2A] font-bold text-xs rounded-xl transition-all duration-300 shadow flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <Mail className="w-4 h-4" /> Send Us An Inquiry
          </button>
        </div>
      </section>
    </div>
  );
};
