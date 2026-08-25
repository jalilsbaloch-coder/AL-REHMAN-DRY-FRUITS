import React, { useState } from 'react';
import { X, Lock, Mail, User, Phone, MapPin, Building, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { User as CustomerUser } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: CustomerUser) => void;
  initialMode?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  initialMode = 'login',
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  
  // Login Form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register Form
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');
  const [registerAddress, setRegisterAddress] = useState('');
  const [registerCity, setRegisterCity] = useState('Karachi');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const emailTrimmed = loginEmail.trim().toLowerCase();
    if (!emailTrimmed || !loginPassword) {
      setErrorMessage('Please enter both your email address and password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Demo simulated authentic customer session
      const matchedUser: CustomerUser = {
        id: 501,
        name: emailTrimmed.includes('jalil') ? 'Jalil Rehman' : 'Valued Customer',
        email: emailTrimmed,
        phone: '0321-2907361',
        address: 'Main Wholesale Dry Fruit Market',
        city: 'Karachi',
        created_at: new Date().toISOString().substring(0, 10),
      };

      onLoginSuccess(matchedUser);
      onClose();
    }, 400);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!registerName.trim()) {
      setErrorMessage('Please provide your full name.');
      return;
    }
    if (!registerEmail.trim() || !registerEmail.includes('@')) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }
    if (registerPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters in length.');
      return;
    }
    if (registerPassword !== registerConfirmPassword) {
      setErrorMessage('Passwords do not match. Please re-enter.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const newUser: CustomerUser = {
        id: Math.floor(1000 + Math.random() * 9000),
        name: registerName.trim(),
        email: registerEmail.trim().toLowerCase(),
        phone: registerPhone.trim() || '0321-2907361',
        address: registerAddress.trim() || 'Customer Address',
        city: registerCity,
        created_at: new Date().toISOString().substring(0, 10),
      };

      setSuccessMessage('Account created successfully! Logging you in...');
      setTimeout(() => {
        onLoginSuccess(newUser);
        onClose();
      }, 500);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-stone-200 overflow-hidden relative">
        {/* Modal Header */}
        <div className="bg-[#173B2A] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#29CC29] text-[#173B2A] flex items-center justify-center font-serif font-black text-sm">
              AR
            </div>
            <span className="text-xs text-[#29CC29] uppercase font-bold tracking-widest">
              AL REHMAN DRY FRUITS
            </span>
          </div>

          <h2 className="text-xl font-serif font-bold text-white">
            {mode === 'login' ? 'Customer Sign In' : 'Create Customer Account'}
          </h2>
          <p className="text-xs text-emerald-200 mt-1">
            {mode === 'login'
              ? 'Access your orders, track deliveries, and save shipping details.'
              : 'Join AL REHMAN for seamless checkout and nationwide dispatch.'}
          </p>

          {/* Mode Switch Tabs */}
          <div className="flex bg-black/20 p-1 rounded-xl mt-4 text-xs font-semibold">
            <button
              onClick={() => {
                setMode('login');
                setErrorMessage(null);
              }}
              className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#29CC29] text-[#173B2A] font-bold shadow-sm'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setMode('register');
                setErrorMessage(null);
              }}
              className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#29CC29] text-[#173B2A] font-bold shadow-sm'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Register New Account
            </button>
          </div>
        </div>

        {/* Modal Body Form */}
        <div className="p-6">
          {errorMessage && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#29CC29]" />
              <span>{successMessage}</span>
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#173B2A]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. yourname@gmail.com"
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] focus:ring-2 focus:ring-[#29CC29]/20"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#173B2A]">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] focus:ring-2 focus:ring-[#29CC29]/20"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-[#29CC29] hover:bg-[#22b322] text-[#173B2A] font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? 'Authenticating...' : 'Sign In to Account'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="text-center pt-2 text-xs text-[#64748B]">
                Don't have an account yet?{' '}
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className="text-[#173B2A] font-bold underline hover:text-[#29CC29] cursor-pointer"
                >
                  Create one now
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#173B2A]">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jalil Rehman"
                    value={registerName}
                    onChange={e => setRegisterName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#173B2A]">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. jalilrbaloch73@gmail.com"
                    value={registerEmail}
                    onChange={e => setRegisterEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="0321-2907361"
                      value={registerPhone}
                      onChange={e => setRegisterPhone(e.target.value)}
                      className="w-full pl-8 pr-2 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    City
                  </label>
                  <select
                    value={registerCity}
                    onChange={e => setRegisterCity(e.target.value)}
                    className="w-full px-2.5 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29] font-medium"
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
                  Default Delivery Address
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Street / House details"
                    value={registerAddress}
                    onChange={e => setRegisterAddress(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    Password <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Min 6 chars"
                    value={registerPassword}
                    onChange={e => setRegisterPassword(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#173B2A]">
                    Confirm <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Re-enter"
                    value={registerConfirmPassword}
                    onChange={e => setRegisterConfirmPassword(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F7F2] border border-stone-300 rounded-xl text-xs text-[#1F2937] focus:outline-none focus:border-[#29CC29]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-[#29CC29] hover:bg-[#22b322] text-[#173B2A] font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? 'Creating Account...' : 'Complete Registration'}
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-center pt-1 text-xs text-[#64748B]">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="text-[#173B2A] font-bold underline hover:text-[#29CC29] cursor-pointer"
                >
                  Sign In here
                </button>
              </div>
            </form>
          )}

          <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#29CC29]" />
            <span>Secure Customer Portal • 100% Privacy Protected</span>
          </div>
        </div>
      </div>
    </div>
  );
};
