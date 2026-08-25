import React from 'react';
import { Mail, Phone, Sparkles } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#173B2A] text-white text-xs py-2 px-4 border-b border-[#29CC29]/20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="bg-[#29CC29] text-[#173B2A] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-[#173B2A]" /> Fresh Harvest
          </span>
          <span className="text-emerald-100 font-medium">
            Fresh & Premium Dry Fruits • Nationwide Delivery across Pakistan
          </span>
        </div>
        <div className="flex items-center gap-4 text-emerald-200 text-xs">
          <a
            href="mailto:jalilrbaloch73@gmail.com"
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#29CC29]" /> jalilrbaloch73@gmail.com
          </a>
          <span className="hidden md:inline text-emerald-700">|</span>
          <a
            href="tel:+923212907361"
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#29CC29]" /> 0321-2907361
          </a>
        </div>
      </div>
    </div>
  );
};
