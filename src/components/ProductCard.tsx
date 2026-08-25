import React from 'react';
import { ShoppingBag, Eye, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity?: number) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
}) => {
  return (
    <div
      id={`product-card-${product.id}`}
      className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group justify-between"
    >
      {/* Product Image Stage */}
      <div className="relative h-52 sm:h-56 bg-stone-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Stock Badge */}
        <span className="absolute top-2.5 right-2.5 bg-[#173B2A] text-[#29CC29] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow border border-[#29CC29]/30 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#29CC29] animate-pulse"></span>
          In Stock ({product.stock_quantity})
        </span>

        {/* Category Tag */}
        <span className="absolute bottom-2.5 left-2.5 bg-[#173B2A]/90 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-0.5 rounded border-l-2 border-[#29CC29]">
          {product.category_name}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif font-bold text-base text-[#173B2A] group-hover:text-[#29CC29] transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-[#64748B] mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="pt-4 mt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          {/* Price & Unit */}
          <div>
            <span className="text-[10px] text-[#64748B] uppercase tracking-wider block font-semibold">
              Price ({product.unit || '250g'})
            </span>
            <span className="text-lg sm:text-xl font-bold font-serif text-[#173B2A]">
              Rs. {product.price.toLocaleString()}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <button
              id={`quick-view-btn-${product.id}`}
              onClick={() => onQuickView(product)}
              className="p-2 text-[#64748B] hover:text-[#173B2A] hover:bg-[#EAF8EA] rounded-xl transition-colors cursor-pointer border border-stone-200"
              title="Quick View"
              aria-label={`Quick view ${product.name}`}
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={() => onAddToCart(product, 1)}
              className="px-3.5 sm:px-4 py-2 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white text-xs font-bold rounded-xl transition-all duration-300 flex items-center gap-1.5 shadow hover:shadow-md cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
