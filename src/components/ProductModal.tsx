import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleIncrement = () => {
    if (quantity < product.stock_quantity) {
      setQuantity(q => q + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  const handleAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full border border-stone-200 shadow-2xl relative max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          id="product-modal-close-btn"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-[#173B2A] shadow-md transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Image */}
        <div className="md:w-1/2 h-64 md:h-auto bg-stone-100 relative">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-3 left-3 bg-[#173B2A] text-[#29CC29] text-xs font-bold px-3 py-1 rounded-md">
            {product.category_name}
          </span>
        </div>

        {/* Right: Details & Add to Cart */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-4 overflow-y-auto">
          <div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#29CC29] uppercase tracking-wider bg-[#EAF8EA] px-2.5 py-0.5 rounded-full mb-1">
              <Sparkles className="w-3 h-3 text-[#D4A017]" /> 100% Pure & Fresh
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#173B2A]">
              {product.name}
            </h2>
            <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
              {product.description}
            </p>

            {/* Price and Stock */}
            <div className="mt-4 p-3.5 bg-[#F7F7F2] rounded-2xl border border-stone-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-[#64748B] uppercase font-bold block">
                  Price ({product.unit || '250g'})
                </span>
                <span className="text-xl font-bold font-serif text-[#173B2A]">
                  Rs. {product.price.toLocaleString()}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#64748B] uppercase font-bold block">
                  Availability
                </span>
                <span className="text-xs font-bold text-[#29CC29] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> In Stock ({product.stock_quantity})
                </span>
              </div>
            </div>
          </div>

          {/* Quantity & CTA */}
          <div className="space-y-4 pt-2 border-t border-stone-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#173B2A]">Quantity:</span>
              <div className="flex items-center gap-2 bg-stone-100 p-1 rounded-xl border border-stone-200">
                <button
                  id="modal-qty-minus-btn"
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  className="p-1.5 rounded-lg bg-white text-[#173B2A] hover:bg-stone-200 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-bold text-[#173B2A]">
                  {quantity}
                </span>
                <button
                  id="modal-qty-plus-btn"
                  onClick={handleIncrement}
                  disabled={quantity >= product.stock_quantity}
                  className="p-1.5 rounded-lg bg-white text-[#173B2A] hover:bg-stone-200 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <button
              id="modal-add-to-cart-btn"
              onClick={handleAdd}
              className="w-full py-3.5 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Cart • Rs. {(product.price * quantity).toLocaleString()}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
