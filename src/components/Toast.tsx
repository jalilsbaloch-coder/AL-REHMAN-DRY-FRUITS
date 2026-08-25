import React, { useEffect } from 'react';
import { ShoppingBag, CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: { text: string; subtext?: string } | null;
  onClose: () => void;
  onViewCart: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose, onViewCart }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up max-w-sm w-full bg-[#173B2A] text-white p-4 rounded-2xl shadow-2xl border border-[#29CC29]/40 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#29CC29] text-[#173B2A] flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <div className="font-bold text-xs text-white">{message.text}</div>
          {message.subtext && (
            <div className="text-[11px] text-emerald-200 mt-0.5">{message.subtext}</div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={onViewCart}
          className="px-3 py-1.5 bg-[#29CC29] text-[#173B2A] hover:bg-white text-[11px] font-bold rounded-lg transition-colors cursor-pointer"
        >
          View Cart
        </button>
        <button
          onClick={onClose}
          className="p-1 text-emerald-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Dismiss toast"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
