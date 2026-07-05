import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Eye, EyeOff, Activity, ArrowRight } from 'lucide-react';

export const SignUp = () => {
  const { triggerToast } = useApp();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', agree: false });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Full name is required';
    }
    if (!formData.email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      tempErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.agree) {
      tempErrors.agree = 'You must agree to the Terms & Conditions';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      triggerToast('Validation Error', 'Please complete all required fields.', 'error');
      return;
    }

    // Advance to OTP page with state
    triggerToast('Account Created', 'Please verify your email address.', 'info');
    navigate('/auth/otp', { state: { email: formData.email, name: formData.name } });
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-5xl w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-slate-200/50 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Left Side: Graphic/Illustration */}
        <div className="hidden md:flex flex-col justify-center p-12 bg-sky-500 text-white relative">
          <div className="space-y-6 max-w-sm mx-auto text-left relative z-10">
            <h3 className="text-4xl font-extrabold font-display leading-tight">
              Begin your health journey with us
            </h3>
            <p className="text-sky-100 text-sm leading-relaxed">
              Create an account in less than a minute and instantly connect with top-rated primary care physicians and specialists.
            </p>
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3 border border-white/5">
                <div className="h-6 w-6 rounded bg-white/20 flex items-center justify-center font-bold text-xs text-white">✓</div>
                <span className="text-xs text-sky-50">Free registration and dashboard access</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3 border border-white/5">
                <div className="h-6 w-6 rounded bg-white/20 flex items-center justify-center font-bold text-xs text-white">✓</div>
                <span className="text-xs text-sky-50">Secure and confidential medical reports</span>
              </div>
            </div>
          </div>
          {/* Background decorations */}
          <div className="absolute top-0 right-0 h-40 w-40 bg-sky-400 rounded-full blur-3xl opacity-50 translate-x-12 -translate-y-12"></div>
          <div className="absolute bottom-0 left-0 h-52 w-52 bg-sky-600 rounded-full blur-3xl opacity-50 -translate-x-12 translate-y-12"></div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white mb-3">
              <Activity className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white font-display">
              Create Account
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Join HealthHub and take control of your healthcare.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-white rounded-xl px-4 py-2.5 text-sm border focus:outline-none focus:border-sky-500 transition-colors ${
                  errors.name ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700'
                }`}
                placeholder="John Doe"
              />
              {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-white rounded-xl px-4 py-2.5 text-sm border focus:outline-none focus:border-sky-500 transition-colors ${
                  errors.email ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700'
                }`}
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`w-full bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-white rounded-xl px-4 py-2.5 text-sm border focus:outline-none focus:border-sky-500 transition-colors ${
                    errors.password ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-rose-500">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className={`w-full bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-white rounded-xl px-4 py-2.5 text-sm border focus:outline-none focus:border-sky-500 transition-colors ${
                  errors.confirmPassword ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700'
                }`}
                placeholder="••••••••"
              />
              {errors.confirmPassword && <p className="mt-1 text-xs text-rose-500">{errors.confirmPassword}</p>}
            </div>

            {/* Terms and conditions */}
            <div>
              <label className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.agree}
                  onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
                  className="mt-0.5 h-4 w-4 rounded text-sky-500 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-sky-500"
                />
                <span>
                  I agree to the{' '}
                  <Link to="/privacy-policy" className="font-semibold text-sky-500 hover:text-sky-600">
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link to="/terms-conditions" className="font-semibold text-sky-500 hover:text-sky-600">
                    Terms & Conditions
                  </Link>
                </span>
              </label>
              {errors.agree && <p className="mt-1 text-xs text-rose-500">{errors.agree}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl py-3.5 font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-sky-100 dark:shadow-none cursor-pointer"
            >
              <span>Create Account</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/auth/login" className="font-semibold text-sky-500 hover:text-sky-600">
              Log in
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
