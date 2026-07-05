import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Activity, Mail, ArrowLeft, Send } from 'lucide-react';

export const ForgotPassword = () => {
  const { triggerToast } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Email is required');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email is invalid');
      return;
    }

    setError('');
    setSubmitted(true);
    triggerToast('OTP Code Sent', `Reset OTP sent to ${email}`, 'success');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden border border-slate-200/50 dark:border-slate-800 p-8 sm:p-10 animate-in fade-in duration-200">
        
        <div className="mb-6 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white mb-4">
            <Activity className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white font-display">
            Reset Password
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {submitted 
              ? "We've sent a 6-digit OTP code to your email." 
              : "Enter your email and we'll send you an OTP to reset your password."}
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  className={`w-full bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-white rounded-xl pl-10 pr-4 py-3 text-sm border focus:outline-none focus:border-sky-500 transition-colors ${
                    error ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700'
                  }`}
                  placeholder="you@example.com"
                />
                <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
              </div>
              {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl py-3.5 font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-sky-100 dark:shadow-none cursor-pointer"
            >
              <span>Send Verification OTP</span>
              <Send className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="bg-sky-50 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/30 rounded-2xl p-4 text-center">
              <span className="text-xs text-sky-700 dark:text-sky-400 block font-semibold mb-1">Sent to:</span>
              <span className="text-sm text-slate-700 dark:text-slate-200 font-mono font-bold break-all">{email}</span>
            </div>

            <button
              onClick={() => navigate('/auth/otp', { state: { email } })}
              className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl py-3.5 font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <span>Go to OTP Screen</span>
            </button>

            <button
              onClick={() => setSubmitted(false)}
              className="w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 py-1"
            >
              Resend to a different email
            </button>
          </div>
        )}

        <div className="mt-8 border-t border-slate-100 dark:border-slate-800 pt-5 text-center">
          <Link
            to="/auth/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-sky-500"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Sign In</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
