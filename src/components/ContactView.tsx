import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, User, Sparkles } from 'lucide-react';
import { ContactMessage } from '../types';

interface ContactViewProps {
  onSendMessage: (msg: Omit<ContactMessage, 'id' | 'created_at' | 'status'>) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onSendMessage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      onSendMessage({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || 'N/A',
        subject: formData.subject,
        message: formData.message,
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    }
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-[#29CC29] text-xs font-bold uppercase tracking-widest bg-[#EAF8EA] px-3 py-1 rounded-full border border-[#29CC29]/30">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#173B2A]">
          Contact AL REHMAN DRY FRUITS
        </h1>
        <p className="text-xs sm:text-sm text-[#64748B] max-w-xl mx-auto">
          We welcome your inquiries regarding retail orders, wholesale packaging, corporate gifts, and nationwide delivery.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Cards (Left) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#173B2A] text-white p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl border border-emerald-900">
            <h2 className="font-serif font-bold text-xl text-white">
              Official Store Details
            </h2>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/10 text-[#29CC29] flex-shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-emerald-200 font-semibold">Store Representative</div>
                  <div className="text-white font-bold text-sm mt-0.5">Jalil Rehman</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/10 text-[#29CC29] flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-emerald-200 font-semibold">Email Contact</div>
                  <a
                    href="mailto:jalilrbaloch73@gmail.com"
                    className="text-white font-bold hover:text-[#29CC29] transition-colors block mt-0.5"
                  >
                    jalilrbaloch73@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/10 text-[#29CC29] flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-emerald-200 font-semibold">Phone & WhatsApp</div>
                  <a
                    href="tel:+923212907361"
                    className="text-white font-bold hover:text-[#29CC29] transition-colors block mt-0.5"
                  >
                    0321-2907361
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/10 text-[#29CC29] flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-emerald-200 font-semibold">Dispatch Hub</div>
                  <div className="text-white font-bold mt-0.5">
                    Wholesale Dry Fruit Market, Karachi & Quetta Sourcing Hub, Pakistan
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/10 text-[#29CC29] flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-emerald-200 font-semibold">Customer Service Hours</div>
                  <div className="text-white font-bold mt-0.5">
                    Mon - Sat: 9:00 AM – 9:00 PM (PKT)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form (Right) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
          <h2 className="font-serif font-bold text-xl text-[#173B2A] pb-3 border-b border-stone-100">
            Send Us an Inquiry
          </h2>

          {submitted ? (
            <div className="bg-[#EAF8EA] border border-[#29CC29]/40 rounded-2xl p-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#29CC29] mx-auto" />
              <h3 className="font-serif font-bold text-base text-[#173B2A]">
                Message Sent Successfully!
              </h3>
              <p className="text-xs text-[#64748B]">
                Thank you for contacting AL REHMAN DRY FRUITS. Representative Jalil Rehman will review your message and reply promptly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2 bg-[#173B2A] text-white text-xs font-bold rounded-xl"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name-input"
                    type="text"
                    required
                    placeholder="e.g. Asad Malik"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email-input"
                    type="email"
                    required
                    placeholder="yourname@gmail.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone-input"
                    type="tel"
                    placeholder="0321-2907361"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    Subject
                  </label>
                  <select
                    id="contact-subject-select"
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] font-semibold"
                  >
                    <option value="General Inquiry">General Product Inquiry</option>
                    <option value="Wholesale Bulk Order">Wholesale / Bulk Order</option>
                    <option value="Gift Box Inquiry">Corporate / Wedding Gift Boxes</option>
                    <option value="Delivery Question">Order & Delivery Status</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#173B2A]">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="contact-message-input"
                  required
                  rows={4}
                  placeholder="How can we assist you with our dry fruits selection?"
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] resize-none"
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                className="w-full py-3.5 bg-[#29CC29] hover:bg-[#173B2A] text-[#173B2A] hover:text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
