import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Phone, Mail, MapPin, Send, HelpCircle } from 'lucide-react';

export const ContactUs = () => {
  const { triggerToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    
    triggerToast('Message Sent', 'Our support team will get back to you shortly.', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-left space-y-1">
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
          Get in Touch
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Have an inquiry? Fill in the form and our administrative staff will respond to you.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Contacts Info Card (4 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 text-left space-y-6 shadow-sm">
          
          <h3 className="font-display font-extrabold text-sm text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-3">
            Contact Information
          </h3>

          <div className="space-y-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex gap-3">
              <Phone className="h-5 w-5 text-sky-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-700 dark:text-slate-350 block">Customer Care Hotline</span>
                <span className="block mt-0.5">+1 (800) 555-0199</span>
                <span className="text-[10px]">Monday - Friday (8:00 AM - 6:00 PM)</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Mail className="h-5 w-5 text-sky-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-700 dark:text-slate-350 block">Support Desk Email</span>
                <span className="block mt-0.5">support@healthhub.example.com</span>
              </div>
            </div>

            <div className="flex gap-3">
              <MapPin className="h-5 w-5 text-sky-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-700 dark:text-slate-350 block">Clinical HQ Address</span>
                <span className="block mt-0.5">1200 Medical Plaza, Health District, Seattle, WA 98101</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Contact Form Panel (8 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-left shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-750 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Your Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-750 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Subject
              </label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="How can we help you?"
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-750 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Message Content
              </label>
              <textarea
                required
                rows="4"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your query details here..."
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-750 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-sky-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="px-5 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-sky-100 dark:shadow-none transition-colors cursor-pointer"
            >
              <span>Submit Inquiry</span>
              <Send className="h-4 w-4" />
            </button>

          </form>
        </div>

      </div>

    </div>
  );
};
