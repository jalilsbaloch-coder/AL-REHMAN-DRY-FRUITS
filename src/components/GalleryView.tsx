import React, { useState } from 'react';
import { Sparkles, Eye, X } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryViewProps {
  gallery: GalleryItem[];
}

export const GalleryView: React.FC<GalleryViewProps> = ({ gallery }) => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-[#29CC29] text-xs font-bold uppercase tracking-widest bg-[#EAF8EA] px-3 py-1 rounded-full border border-[#29CC29]/30">
          Visual Showcase
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#173B2A]">
          Store & Harvest Gallery
        </h1>
        <p className="text-xs sm:text-sm text-[#64748B] max-w-xl mx-auto">
          Explore photographs of our orchard harvests, store displays, packaging, and sorting procedures.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {gallery.map(item => (
          <div
            key={item.id}
            onClick={() => setSelectedImage(item)}
            className="group relative h-64 rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer bg-stone-100"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#173B2A]/90 via-[#173B2A]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
              <span className="text-[10px] font-bold text-[#29CC29] uppercase tracking-wider bg-black/30 px-2 py-0.5 rounded w-fit mb-1">
                {item.category}
              </span>
              <h3 className="font-serif font-bold text-sm text-white line-clamp-1">{item.title}</h3>
              <p className="text-[11px] text-emerald-100 line-clamp-1 mt-0.5">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in">
          <div className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-300">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#173B2A] hover:bg-white shadow-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-6 bg-white space-y-1">
              <span className="text-[#29CC29] text-xs font-bold uppercase tracking-wider">
                {selectedImage.category}
              </span>
              <h3 className="text-xl font-serif font-bold text-[#173B2A]">{selectedImage.title}</h3>
              <p className="text-xs text-[#64748B]">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
