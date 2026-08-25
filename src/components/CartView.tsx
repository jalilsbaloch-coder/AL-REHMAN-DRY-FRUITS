import React from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Truck, ShieldCheck, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: number, newQty: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
  onContinueShopping: () => void;
}

export const CartView: React.FC<CartViewProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  onContinueShopping,
}) => {
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 200 : 0;
  const grandTotal = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="py-16 px-4 max-w-3xl mx-auto text-center space-y-6">
        <div className="w-20 h-20 bg-[#EAF8EA] text-[#29CC29] rounded-full flex items-center justify-center mx-auto shadow-inner">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#173B2A]">
          Your Shopping Cart is Empty
        </h1>
        <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">
          Explore our fresh harvest collection of almonds, walnuts, pistachios, dates, and trail blends.
        </p>
        <button
          id="cart-empty-shop-now-btn"
          onClick={onContinueShopping}
          className="px-8 py-3.5 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-300 shadow-md inline-flex items-center gap-2 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" /> Start Shopping Now
        </button>
      </div>
    );
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-200 gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#173B2A]">
            Shopping Cart ({cart.reduce((s, i) => s + i.quantity, 0)} items)
          </h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Review your dry fruits selection before proceeding to checkout
          </p>
        </div>
        <button
          id="clear-cart-btn"
          onClick={onClearCart}
          className="text-xs text-rose-600 hover:text-rose-800 font-semibold self-start sm:self-auto cursor-pointer"
        >
          Clear Entire Cart
        </button>
      </div>

      {/* Delivery Info Banner */}
      <div className="bg-[#F7F7F2] border border-stone-200 rounded-2xl p-4 flex items-center gap-3">
        <div className="p-2 rounded-xl bg-[#EAF8EA] text-[#29CC29]">
          <Truck className="w-5 h-5" />
        </div>
        <div className="text-xs">
          <span className="font-bold text-[#173B2A] block">Nationwide Doorstep Delivery across Pakistan</span>
          <span className="text-[#64748B]">Cash on Delivery (COD) available for all cities. Inspected & sealed freshness.</span>
        </div>
      </div>

      {/* Main Cart Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Item Rows */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map(item => (
            <div
              key={item.product.id}
              id={`cart-item-${item.product.id}`}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 sm:w-22 sm:h-22 rounded-xl object-cover border border-stone-100 flex-shrink-0"
                />
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#29CC29] bg-[#EAF8EA] px-2 py-0.5 rounded">
                    {item.product.category_name}
                  </span>
                  <h3 className="font-serif font-bold text-sm sm:text-base text-[#173B2A] mt-1">
                    {item.product.name}
                  </h3>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    Unit: <span className="font-semibold text-[#1F2937]">{item.product.unit || '250g'}</span> • Rs. {item.product.price.toLocaleString()} each
                  </div>
                </div>
              </div>

              {/* Quantity Controls & Price */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                {/* Quantity */}
                <div className="flex items-center gap-2 bg-[#F7F7F2] p-1 rounded-xl border border-stone-200">
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="p-1.5 rounded-lg bg-white text-[#173B2A] hover:bg-stone-200 disabled:opacity-30 cursor-pointer shadow-2xs"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-[#173B2A]">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                    disabled={item.quantity >= item.product.stock_quantity}
                    className="p-1.5 rounded-lg bg-white text-[#173B2A] hover:bg-stone-200 disabled:opacity-30 cursor-pointer shadow-2xs"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Subtotal for Item */}
                <div className="text-right min-w-[90px]">
                  <span className="text-sm sm:text-base font-bold font-serif text-[#173B2A] block">
                    Rs. {(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                  title="Remove from cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Box */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-6">
          <h2 className="font-serif font-bold text-lg text-[#173B2A] pb-3 border-b border-stone-100">
            Order Summary
          </h2>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-[#64748B]">
              <span>Cart Subtotal</span>
              <span className="font-bold text-[#1F2937]">Rs. {subtotal.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-[#64748B]">
              <span>Nationwide Delivery</span>
              <span className="font-bold text-[#1F2937]">Rs. {deliveryFee.toLocaleString()}</span>
            </div>

            <div className="pt-3 border-t border-stone-100 flex justify-between items-center text-sm sm:text-base font-serif font-bold text-[#173B2A]">
              <span>Grand Total</span>
              <span className="text-[#29CC29] text-xl font-bold">
                Rs. {grandTotal.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <button
              id="proceed-to-checkout-btn"
              onClick={onProceedToCheckout}
              className="w-full py-3.5 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="cart-continue-shopping-btn"
              onClick={onContinueShopping}
              className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-[#173B2A] font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>

          <div className="pt-2 text-[11px] text-[#64748B] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#29CC29] flex-shrink-0" />
            <span>Cash on Delivery across Pakistan. Pay upon inspection at your doorstep.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
