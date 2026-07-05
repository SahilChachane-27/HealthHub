import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Eye, EyeOff, Activity, ArrowRight } from 'lucide-react';

export const Login = () => {
  const { setUserRole, triggerToast } = useApp();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '', rememberMe: false });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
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
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      triggerToast('Validation Error', 'Please check form fields.', 'error');
      return;
    }

    // Simulate successful login
    setUserRole('Patient');
    triggerToast('Welcome Back!', 'Successfully logged in as Alex Johnson.', 'success');
    navigate('/dashboard/patient');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-5xl w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-slate-200/50 dark:border-slate-800">
        
        {/* Left Side: Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white mb-4">
              <Activity className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display">
              Welcome back
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Access your medical records and book appointments.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-white rounded-xl px-4 py-3 text-sm border focus:outline-none focus:border-sky-500 transition-colors ${
                  errors.email ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700'
                }`}
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  Password
                </label>
                <Link
                  to="/auth/forgot-password"
                  className="text-xs font-semibold text-sky-500 hover:text-sky-600"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`w-full bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-white rounded-xl px-4 py-3 text-sm border focus:outline-none focus:border-sky-500 transition-colors ${
                    errors.password ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-rose-500">{errors.password}</p>}
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                  className="h-4 w-4 rounded text-sky-500 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-sky-500"
                />
                <span>Remember this device</span>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl py-3.5 font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-sky-100 dark:shadow-none cursor-pointer"
            >
              <span>Sign In</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Social Logins */}
          <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-6">
            <span className="text-center block text-xs text-slate-400 uppercase tracking-wider mb-4">
              Or continue with
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setUserRole('Patient');
                  triggerToast('Social Auth Success', 'Logged in via Google.', 'success');
                  navigate('/dashboard/patient');
                }}
                className="flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.62-.63-1.05-1.38-1.18-2.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setUserRole('Patient');
                  triggerToast('Social Auth Success', 'Logged in via Apple.', 'success');
                  navigate('/dashboard/patient');
                }}
                className="flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors"
              >
                <svg className="h-4 w-4 fill-current text-slate-800 dark:text-white" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.56 2.95-1.39z" />
                </svg>
                <span>Apple</span>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/auth/signup" className="font-semibold text-sky-500 hover:text-sky-600">
              Sign up free
            </Link>
          </div>
        </div>

        {/* Right Side: Graphic/Illustration */}
        <div className="hidden md:flex flex-col justify-center p-12 bg-sky-500 text-white relative">
          <div className="space-y-6 max-w-sm mx-auto text-left relative z-10">
            <h3 className="text-4xl font-extrabold font-display leading-tight">
              A smarter way to manage your health
            </h3>
            <p className="text-sky-100 text-sm leading-relaxed">
              Find verified doctors, read authentic reviews, check your symptoms, and keep your prescription records safe in our secure cloud storage.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="bg-white/10 rounded-2xl p-4 flex-grow border border-white/10">
                <span className="text-2xl font-bold font-display block">10k+</span>
                <span className="text-xs text-sky-100">Patients Active</span>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 flex-grow border border-white/10">
                <span className="text-2xl font-bold font-display block">500+</span>
                <span className="text-xs text-sky-100">Specialists</span>
              </div>
            </div>
          </div>
          {/* Background decorations */}
          <div className="absolute top-0 right-0 h-40 w-40 bg-sky-400 rounded-full blur-3xl opacity-50 translate-x-12 -translate-y-12"></div>
          <div className="absolute bottom-0 left-0 h-52 w-52 bg-sky-600 rounded-full blur-3xl opacity-50 -translate-x-12 translate-y-12"></div>
        </div>

      </div>
    </div>
  );
};
