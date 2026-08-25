import React, { useState } from 'react';
import { User as UserIcon, Package, MapPin, Mail, Phone, LogOut, CheckCircle2, Clock, AlertCircle, ShoppingBag, ArrowRight, ShieldCheck, Edit3, Save } from 'lucide-react';
import { User, Order } from '../types';

interface AccountViewProps {
  currentUser: User;
  orders: Order[];
  onUpdateProfile: (updated: User) => void;
  onLogout: () => void;
  onShopNow: () => void;
}

export const AccountView: React.FC<AccountViewProps> = ({
  currentUser,
  orders,
  onUpdateProfile,
  onLogout,
  onShopNow,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<User>({ ...currentUser });
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Filter orders for this customer (by matching customer_id OR customer email)
  const myOrders = orders.filter(
    order =>
      (order.customer_id && order.customer_id === currentUser.id) ||
      order.email.toLowerCase() === currentUser.email.toLowerCase()
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(profileData);
    setIsEditing(false);
    setSuccessMsg('Your account profile details have been saved successfully.');
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Completed
          </span>
        );
      case 'Processing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800 border border-blue-300">
            <Clock className="w-3 h-3 text-blue-600" /> Processing
          </span>
        );
      case 'Confirmed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
            <CheckCircle2 className="w-3 h-3 text-amber-600" /> Confirmed
          </span>
        );
      case 'Cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
            <AlertCircle className="w-3 h-3 text-rose-600" /> Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-stone-100 text-stone-700 border border-stone-300">
            <Clock className="w-3 h-3 text-stone-500" /> Pending
          </span>
        );
    }
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-[#173B2A] rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl border border-emerald-900">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#29CC29] text-[#173B2A] flex items-center justify-center font-serif font-black text-2xl shadow-lg flex-shrink-0">
            {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <span className="text-xs text-[#29CC29] font-bold uppercase tracking-widest block">
              Customer Account
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              {currentUser.name}
            </h1>
            <p className="text-xs text-emerald-200 mt-0.5 flex items-center gap-2">
              <span>{currentUser.email}</span>
              {currentUser.city && (
                <>
                  <span>•</span>
                  <span>{currentUser.city}, Pakistan</span>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onLogout}
            className="px-4 py-2.5 bg-white/10 hover:bg-rose-600/90 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer border border-white/20 hover:border-rose-600"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-stone-200 gap-2">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-4 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'orders'
              ? 'border-[#29CC29] text-[#173B2A]'
              : 'border-transparent text-stone-500 hover:text-[#173B2A]'
          }`}
        >
          <Package className="w-4 h-4 text-[#29CC29]" />
          <span>My Orders ({myOrders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-3 px-4 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'profile'
              ? 'border-[#29CC29] text-[#173B2A]'
              : 'border-transparent text-stone-500 hover:text-[#173B2A]'
          }`}
        >
          <UserIcon className="w-4 h-4 text-[#29CC29]" />
          <span>Profile & Shipping Details</span>
        </button>
      </div>

      {/* Alert feedback */}
      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#29CC29]" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* TAB 1: MY ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {myOrders.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm space-y-4 max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-full bg-[#EAF8EA] text-[#29CC29] flex items-center justify-center mx-auto">
                <Package className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-serif font-bold text-[#173B2A]">
                No Orders Placed Yet
              </h2>
              <p className="text-xs text-[#64748B] leading-relaxed">
                You haven't placed any dry-fruit orders with this account yet. Explore our fresh orchard harvests and enjoy fast nationwide delivery.
              </p>
              <button
                onClick={onShopNow}
                className="px-6 py-3 bg-[#29CC29] hover:bg-[#22b322] text-[#173B2A] font-bold text-xs rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {myOrders.map(order => (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 space-y-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-[#173B2A] text-base">
                          Order #{order.id}
                        </span>
                        {getStatusBadge(order.status)}
                      </div>
                      <div className="text-xs text-[#64748B] mt-0.5">
                        Placed on {order.created_at} • Cash on Delivery
                      </div>
                    </div>

                    <div className="text-right sm:text-right">
                      <div className="text-xs text-[#64748B]">Total Amount</div>
                      <div className="text-base font-serif font-bold text-[#29CC29]">
                        Rs. {order.total_amount.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Order Items Table */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#173B2A] uppercase tracking-wider">
                      Ordered Products
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {order.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-[#F7F7F2] text-xs"
                        >
                          <span className="font-semibold text-[#1F2937]">{item.product_name}</span>
                          <span className="text-[#64748B]">
                            {item.quantity} × Rs. {item.price.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Summary */}
                  <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row justify-between text-xs text-[#64748B] gap-2">
                    <div>
                      <span className="font-bold text-[#173B2A]">Recipient: </span>
                      {order.customer_name} ({order.phone})
                    </div>
                    <div>
                      <span className="font-bold text-[#173B2A]">Address: </span>
                      {order.address}, {order.city}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PROFILE & SHIPPING DETAILS */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm max-w-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6">
            <div>
              <h2 className="text-lg font-serif font-bold text-[#173B2A]">
                Customer Profile & Shipping Address
              </h2>
              <p className="text-xs text-[#64748B]">
                Your information is used to prefill checkout for fast order placement.
              </p>
            </div>

            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-stone-100 hover:bg-[#EAF8EA] text-[#173B2A] font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#29CC29]" /> Edit Details
              </button>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#173B2A]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={profileData.name}
                  onChange={e => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#173B2A]">
                  Email Address (Account Login)
                </label>
                <input
                  type="email"
                  disabled
                  value={profileData.email}
                  className="w-full px-3 py-2 bg-stone-100 border border-stone-200 rounded-xl text-xs text-stone-500 cursor-not-allowed"
                />
                <span className="text-[10px] text-stone-400">
                  Email address is linked to your account orders.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    Phone Number (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    value={profileData.phone || ''}
                    onChange={e => setProfileData({ ...profileData, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    Default City
                  </label>
                  <select
                    value={profileData.city || 'Karachi'}
                    onChange={e => setProfileData({ ...profileData, city: e.target.value })}
                    className="w-full px-3 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  >
                    <option value="Karachi">Karachi</option>
                    <option value="Lahore">Lahore</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Peshawar">Peshawar</option>
                    <option value="Quetta">Quetta</option>
                    <option value="Multan">Multan</option>
                    <option value="Faisalabad">Faisalabad</option>
                    <option value="Other City">Other City</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#173B2A]">
                  Default Delivery Street Address
                </label>
                <textarea
                  rows={2}
                  value={profileData.address || ''}
                  onChange={e => setProfileData({ ...profileData, address: e.target.value })}
                  className="w-full px-3 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] resize-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#29CC29] hover:bg-[#22b322] text-[#173B2A] font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileData({ ...currentUser });
                    setIsEditing(false);
                  }}
                  className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-[#1F2937] font-semibold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#F7F7F2] rounded-2xl">
                  <span className="text-[#64748B] block text-[11px]">Full Name</span>
                  <span className="text-[#173B2A] font-bold text-sm">{currentUser.name}</span>
                </div>

                <div className="p-4 bg-[#F7F7F2] rounded-2xl">
                  <span className="text-[#64748B] block text-[11px]">Email Address</span>
                  <span className="text-[#173B2A] font-bold text-sm">{currentUser.email}</span>
                </div>

                <div className="p-4 bg-[#F7F7F2] rounded-2xl">
                  <span className="text-[#64748B] block text-[11px]">Contact Phone</span>
                  <span className="text-[#173B2A] font-bold text-sm">
                    {currentUser.phone || 'Not provided'}
                  </span>
                </div>

                <div className="p-4 bg-[#F7F7F2] rounded-2xl">
                  <span className="text-[#64748B] block text-[11px]">City</span>
                  <span className="text-[#173B2A] font-bold text-sm">
                    {currentUser.city || 'Karachi'}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-[#F7F7F2] rounded-2xl">
                <span className="text-[#64748B] block text-[11px]">Delivery Address</span>
                <span className="text-[#173B2A] font-bold text-sm">
                  {currentUser.address || 'No street address on record'}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
