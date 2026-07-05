import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Activity, Mail, Phone, MapPin, Send } from 'lucide-react';

export const Footer = () => {
  const { triggerToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    triggerToast('Subscribed!', 'Thank you for subscribing to our HealthHub Newsletter.', 'success');
    setEmail('');
  };

  return (
    <footer className="w-full bg-slate-900 text-slate-300 dark:bg-slate-950 border-t border-slate-800 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500 text-white">
                <Activity className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Health<span className="text-sky-500">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Connecting patients with top-tier healthcare professionals worldwide. Fast bookings, secure video consultations, and digital prescriptions all in one premium portal.
            </p>
            
            {/* Contacts */}
            <div className="space-y-2.5 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-sky-400 flex-shrink-0" />
                <span>Emergency: +1 (800) 555-0199 (24/7 Support)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-sky-400 flex-shrink-0" />
                <span>support@healthhub.example.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-sky-400 flex-shrink-0" />
                <span>1200 Medical Plaza, Health District, WA 98101</span>
              </div>
            </div>
          </div>

          {/* Column 2: Specialties */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-slate-100 uppercase font-display mb-4">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/doctors?specialty=Cardiology" className="hover:text-white transition-colors">Cardiology</Link>
              </li>
              <li>
                <Link to="/doctors?specialty=Pediatrics" className="hover:text-white transition-colors">Pediatrics</Link>
              </li>
              <li>
                <Link to="/doctors?specialty=Dermatology" className="hover:text-white transition-colors">Dermatology</Link>
              </li>
              <li>
                <Link to="/doctors?specialty=Neurology" className="hover:text-white transition-colors">Neurology</Link>
              </li>
              <li>
                <Link to="/doctors?specialty=General Medicine" className="hover:text-white transition-colors">General Medicine</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-slate-100 uppercase font-display mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/symptom-checker" className="hover:text-white transition-colors">AI Symptom Checker</Link>
              </li>
              <li>
                <Link to="/video-consultation" className="hover:text-white transition-colors">Video Consultation</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">Medical Blog</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">FAQs</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Help & Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-slate-100 uppercase font-display">
              Newsletter
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Stay updated with latest clinical advisories, health blogs, and clinic schedules.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 mt-2">
              <div className="relative flex-grow">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="w-full bg-slate-800 text-white placeholder-slate-500 rounded-xl px-3 py-2 text-sm border border-slate-700 focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="bg-sky-500 hover:bg-sky-600 text-white rounded-xl px-4 py-2 text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-sky-950/50"
              >
                <span>Subscribe</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          
          {/* Copyrights */}
          <div>
            &copy; {new Date().getFullYear()} HealthHub Inc. All rights reserved. Made for demonstration.
          </div>

          {/* Legal Links */}
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-slate-300">Terms & Conditions</Link>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M9 8H7v3h2v9h3v-9h3.6l.4-3H12V6c0-.9.2-1.2 1.2-1.2H15V1h-2.8C9.7 1 9 2.2 9 4.3V8z" />
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="YouTube">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};
