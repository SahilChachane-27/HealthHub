import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, FileCheck, ArrowLeft } from 'lucide-react';

export const PrivacyPolicy = () => {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 space-y-8 text-left">
      <div>
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-500">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <Shield className="h-7 w-7 text-sky-500" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-850 dark:text-white font-display">Privacy Policy</h1>
        </div>

        <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 space-y-4 leading-relaxed">
          <p className="font-semibold text-slate-700 dark:text-slate-200">Last updated: July 5, 2026</p>
          
          <p>
            At HealthHub, we take your privacy extremely seriously. This Privacy Policy details how we manage, collect, and protect information within this simulated frontend portal.
          </p>

          <h3 className="font-display font-bold text-slate-800 dark:text-white text-sm uppercase tracking-wider pt-2">1. Personal Credentials</h3>
          <p>
            We collect profile information such as Full Name, Email, and Phone number during sign-up. In a production version, this info would be stored securely in an encrypted cloud database. In this demo, it is saved in your browser's local storage database for presentation purposes.
          </p>

          <h3 className="font-display font-bold text-slate-800 dark:text-white text-sm uppercase tracking-wider pt-2">2. Health & Medical Records</h3>
          <p>
            Digital prescriptions, diagnosis reports, and records attached during appointment checkouts are strictly kept locally. No medical transcripts are shared with third parties or exported beyond the local review state.
          </p>
        </div>
      </div>
    </div>
  );
};

export const TermsConditions = () => {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 space-y-8 text-left">
      <div>
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-500">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <FileCheck className="h-7 w-7 text-sky-500" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-850 dark:text-white font-display">Terms & Conditions</h1>
        </div>

        <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 space-y-4 leading-relaxed">
          <p className="font-semibold text-slate-700 dark:text-slate-200">Last updated: July 5, 2026</p>

          <p>
            Welcome to HealthHub. By accessing our platform, you agree to comply with the terms and conditions outlined below.
          </p>

          <h3 className="font-display font-bold text-slate-800 dark:text-white text-sm uppercase tracking-wider pt-2">1. Booking Simulation Disclaimer</h3>
          <p>
            HealthHub is a prototype frontend layout. All appointments, invoices, prescriptions, and telehealth video calls are fully simulated. They do not constitute actual medical treatments or clinical bookings.
          </p>

          <h3 className="font-display font-bold text-slate-800 dark:text-white text-sm uppercase tracking-wider pt-2">2. Liability Limitation</h3>
          <p>
            We are not responsible for any actual clinical decisions or outcomes resulting from using this prototype. For critical health matters, please contact emergency hotline numbers immediately.
          </p>
        </div>
      </div>
    </div>
  );
};
