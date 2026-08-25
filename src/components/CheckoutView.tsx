import React, { useState, useEffect } from 'react';
import { ShieldCheck, Truck, ArrowLeft, CheckCircle2, ShoppingBag, User as UserIcon, LogIn } from 'lucide-react';
import { CartItem, Order, User } from '../types';

interface CheckoutViewProps {
  cart: CartItem[];
  onPlaceOrder: (orderData: any) => void;
  onBackToCart: () => void;
  currentUser?: User | null;
  onOpenAuth?: (mode?: 'login' | 'register') => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cart,
  onPlaceOrder,
  onBackToCart,
  currentUser,
  onOpenAuth,
}) => {
  const [formData, setFormData] = useState({
    customer_name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
    city: currentUser?.city || 'Karachi',
    notes: '',
  });

  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        customer_name: prev.customer_name || currentUser.name || '',
        email: prev.email || currentUser.email || '',
        phone: prev.phone || currentUser.phone || '',
        address: prev.address || currentUser.address || '',
        city: prev.city || currentUser.city || 'Karachi',
      }));
    }
  }, [currentUser]);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 200 : 0;
  const grandTotal = subtotal + deliveryFee;

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.customer_name.trim()) errs.customer_name = 'Please provide your full name';
    if (!formData.phone.trim()) errs.phone = 'Please provide a valid contact number';
    if (!formData.address.trim()) errs.address = 'Please provide your delivery address';
    if (!formData.city.trim()) errs.city = 'Please select a delivery city';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onPlaceOrder({
        ...formData,
        customer_id: currentUser?.id,
        total_amount: grandTotal,
        items: cart.map(item => ({
          product_name: `${item.product.name} (${item.product.unit || '250g'})`,
          quantity: item.quantity,
          price: item.product.price,
        })),
      });
    }
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center gap-3 pb-4 border-b border-stone-200">
        <button
          id="checkout-back-to-cart-btn"
          onClick={onBackToCart}
          className="p-2 text-stone-500 hover:text-[#173B2A] hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#173B2A]">
            Checkout & Delivery
          </h1>
          <p className="text-xs text-[#64748B]">
            Provide shipping address for Cash on Delivery dispatch across Pakistan
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Shipping Information Form */}
        <div className="lg:col-span-7 space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm">
          {!currentUser && onOpenAuth && (
            <div className="p-3.5 bg-[#EAF8EA] border border-[#29CC29]/30 rounded-2xl flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#173B2A]">
                <UserIcon className="w-4 h-4 text-[#29CC29] flex-shrink-0" />
                <span>Already have an account? <strong>Sign in</strong> for faster auto-filled checkout.</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="px-3 py-1.5 bg-[#29CC29] hover:bg-[#22b322] text-[#173B2A] font-bold rounded-lg text-xs transition-colors flex-shrink-0 cursor-pointer"
              >
                Sign In
              </button>
            </div>
          )}

          {currentUser && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2 text-xs text-emerald-800 font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#29CC29]" />
              <span>Ordering as <strong>{currentUser.name}</strong> ({currentUser.email})</span>
            </div>
          )}

          <h2 className="font-serif font-bold text-lg text-[#173B2A] pb-3 border-b border-stone-100 flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#29CC29]" />
            <span>Shipping Information</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-xs font-bold text-[#173B2A]">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="checkout-name-input"
                type="text"
                required
                placeholder="e.g. Jalil Rehman"
                value={formData.customer_name}
                onChange={e => setFormData({ ...formData, customer_name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] focus:ring-2 focus:ring-[#29CC29]/20"
              />
              {errors.customer_name && (
                <span className="text-[11px] text-rose-500">{errors.customer_name}</span>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#173B2A]">
                Phone Number (WhatsApp) <span className="text-rose-500">*</span>
              </label>
              <input
                id="checkout-phone-input"
                type="tel"
                required
                placeholder="0321-2907361"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] focus:ring-2 focus:ring-[#29CC29]/20"
              />
              {errors.phone && (
                <span className="text-[11px] text-rose-500">{errors.phone}</span>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#173B2A]">
                Email Address
              </label>
              <input
                id="checkout-email-input"
                type="email"
                placeholder="yourname@gmail.com"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] focus:ring-2 focus:ring-[#29CC29]/20"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-xs font-bold text-[#173B2A]">
                Delivery Street Address <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="checkout-address-input"
                required
                rows={2}
                placeholder="House / Apartment #, Street, Sector / Area"
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] focus:ring-2 focus:ring-[#29CC29]/20 resize-none"
              />
              {errors.address && (
                <span className="text-[11px] text-rose-500">{errors.address}</span>
              )}
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-xs font-bold text-[#173B2A]">
                Destination City <span className="text-rose-500">*</span>
              </label>
              <select
                id="checkout-city-select"
                value={formData.city}
                onChange={e => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] focus:ring-2 focus:ring-[#29CC29]/20 font-semibold"
              >
                <option value="Karachi">Karachi</option>
                <option value="Lahore">Lahore</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Rawalpindi">Rawalpindi</option>
                <option value="Peshawar">Peshawar</option>
                <option value="Quetta">Quetta</option>
                <option value="Multan">Multan</option>
                <option value="Faisalabad">Faisalabad</option>
                <option value="Sialkot">Sialkot</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Gujranwala">Gujranwala</option>
                <option value="Other City">Other City across Pakistan</option>
              </select>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-xs font-bold text-[#173B2A]">
                Special Instructions (Optional)
              </label>
              <input
                id="checkout-notes-input"
                type="text"
                placeholder="e.g., Please deliver after 3 PM or ring doorbell"
                value={formData.notes}
                onChange={e => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
              />
            </div>
          </div>

          {/* Payment Method Option */}
          <div className="pt-4 border-t border-stone-100 space-y-3">
            <h3 className="text-xs font-bold text-[#173B2A] uppercase tracking-wider">
              Payment Method
            </h3>
            <div className="p-4 rounded-2xl bg-[#EAF8EA] border border-[#29CC29]/40 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#29CC29] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#173B2A]">Cash on Delivery (COD)</div>
                  <div className="text-[11px] text-[#64748B]">Pay cash directly to courier at delivery</div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#29CC29] uppercase tracking-wider bg-white px-2.5 py-1 rounded-md border border-[#29CC29]/30">
                Verified
              </span>
            </div>
          </div>
        </div>

        {/* Order Review Sidebar */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6 h-fit">
          <h2 className="font-serif font-bold text-lg text-[#173B2A] pb-3 border-b border-stone-100">
            Order Review ({cart.length} items)
          </h2>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {cart.map(item => (
              <div key={item.product.id} className="flex items-center justify-between text-xs py-1.5 border-b border-stone-50">
                <div className="flex items-center gap-2.5">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-10 h-10 rounded-lg object-cover border border-stone-100"
                  />
                  <div>
                    <div className="font-bold text-[#173B2A] line-clamp-1">{item.product.name}</div>
                    <div className="text-[11px] text-[#64748B]">
                      {item.quantity} × Rs. {item.product.price.toLocaleString()} ({item.product.unit || '250g'})
                    </div>
                  </div>
                </div>
                <span className="font-serif font-bold text-[#173B2A]">
                  Rs. {(item.product.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-2 border-t border-stone-100 text-xs">
            <div className="flex justify-between text-[#64748B]">
              <span>Subtotal</span>
              <span className="font-bold text-[#1F2937]">Rs. {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-[#64748B]">
              <span>Delivery Fee</span>
              <span className="font-bold text-[#1F2937]">Rs. {deliveryFee.toLocaleString()}</span>
            </div>
            <div className="pt-3 border-t border-stone-100 flex justify-between items-center text-base font-serif font-bold text-[#173B2A]">
              <span>Total Payable (COD)</span>
              <span className="text-[#29CC29] text-xl">Rs. {grandTotal.toLocaleString()}</span>
            </div>
          </div>

          <button
            id="place-order-btn"
            type="submit"
            className="w-full py-4 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white font-bold text-sm rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>CONFIRM & PLACE ORDER (COD)</span>
          </button>
        </div>
      </form>
    </div>
  );
};
