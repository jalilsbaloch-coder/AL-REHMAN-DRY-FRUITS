import React from 'react';
import { CheckCircle2, ShoppingBag, Printer, ArrowRight, Truck } from 'lucide-react';
import { Order } from '../types';

interface OrderSuccessViewProps {
  order: Order | null;
  onContinueShopping: () => void;
}

export const OrderSuccessView: React.FC<OrderSuccessViewProps> = ({
  order,
  onContinueShopping,
}) => {
  if (!order) {
    return (
      <div className="py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#173B2A]">No recent order record found</h2>
        <button
          onClick={onContinueShopping}
          className="px-6 py-2.5 bg-[#29CC29] text-[#173B2A] font-bold rounded-xl"
        >
          Return to Store
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      {/* Success Badge */}
      <div className="bg-[#EAF8EA] border border-[#29CC29]/40 rounded-3xl p-6 sm:p-8 text-center space-y-3">
        <div className="w-16 h-16 bg-[#29CC29] text-[#173B2A] rounded-full flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="text-[#29CC29] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-[#29CC29]/30">
          Order Successfully Placed
        </span>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#173B2A]">
          Thank You, {order.customer_name}!
        </h1>
        <p className="text-xs sm:text-sm text-[#64748B] max-w-lg mx-auto">
          Your order <strong>#{order.id}</strong> has been logged. Our dispatch team is packaging your fresh dry fruits for prompt shipment across Pakistan.
        </p>
      </div>

      {/* Itemized Invoice Receipt Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
          <div>
            <div className="text-xs text-[#64748B] uppercase font-bold tracking-wider">
              Order Reference
            </div>
            <div className="text-lg font-serif font-bold text-[#173B2A]">
              Order #{order.id}
            </div>
          </div>
          <div className="text-left sm:text-right">
            <div className="text-xs text-[#64748B]">Date: {order.created_at || 'Today'}</div>
            <div className="text-xs font-bold text-[#29CC29] bg-[#EAF8EA] px-2 py-0.5 rounded inline-block mt-0.5">
              Status: {order.status}
            </div>
          </div>
        </div>

        {/* Customer & Shipping Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#F7F7F2] border border-stone-200 text-xs">
          <div>
            <span className="text-[#64748B] block font-semibold">Delivery To:</span>
            <div className="font-bold text-[#1F2937] mt-0.5">{order.customer_name}</div>
            <div className="text-[#64748B] mt-0.5">{order.address}</div>
            <div className="text-[#64748B] font-semibold">{order.city}, Pakistan</div>
          </div>
          <div>
            <span className="text-[#64748B] block font-semibold">Contact & Payment:</span>
            <div className="font-bold text-[#1F2937] mt-0.5">Phone: {order.phone}</div>
            {order.email && <div className="text-[#64748B]">Email: {order.email}</div>}
            <div className="text-[#29CC29] font-bold mt-1">Payment: Cash on Delivery (COD)</div>
          </div>
        </div>

        {/* Ordered Items Table */}
        <div className="space-y-3">
          <h3 className="font-serif font-bold text-sm text-[#173B2A]">Purchased Items</h3>
          <div className="divide-y divide-stone-100 border-y border-stone-100">
            {order.items?.map((item, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#173B2A]">{item.product_name}</span>
                  <span className="text-[#64748B] block text-[11px]">Quantity: {item.quantity}</span>
                </div>
                <span className="font-serif font-bold text-[#173B2A]">
                  Rs. {(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Grand Total */}
        <div className="flex justify-between items-center pt-2 text-base sm:text-lg font-serif font-bold text-[#173B2A]">
          <span>Total Payable (COD):</span>
          <span className="text-xl sm:text-2xl text-[#29CC29]">
            Rs. {order.total_amount.toLocaleString()}
          </span>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-stone-100">
          <button
            onClick={handlePrint}
            className="px-5 py-3 bg-stone-100 hover:bg-stone-200 text-[#173B2A] font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print Invoice
          </button>
          <button
            onClick={onContinueShopping}
            className="flex-1 px-5 py-3 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white font-bold text-xs rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" /> Continue Shopping Dry Fruits
          </button>
        </div>
      </div>
    </div>
  );
};
