import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Sun, Moon, Menu, X, Activity, User, Bell, ChevronDown } from 'lucide-react';

export const Navbar = () => {
  const { theme, toggleTheme, userRole, setUserRole, notifications, triggerToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const navigate = useNavigate();

  const unreadNotifications = notifications.filter(n => !n.read);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Find Doctors', href: '/doctors' },
    { name: 'Video Consult', href: '/video-consultation' },
    { name: 'AI Symptom Checker', href: '/symptom-checker' },
    { name: 'Blog', href: '/blog' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const getDashboardLink = () => {
    switch (userRole) {
      case 'Patient': return '/dashboard/patient';
      case 'Doctor': return '/dashboard/doctor';
      case 'Admin': return '/dashboard/admin';
      default: return null;
    }
  };

  const handleLogout = () => {
    setUserRole('Guest');
    setShowProfileDropdown(false);
    triggerToast('Logged Out', 'Successfully logged out.', 'info');
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white shadow-md shadow-sky-200 dark:shadow-none group-hover:scale-105 transition-transform duration-200">
                <Activity className="h-6 w-6 animate-pulse" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
                Health<span className="text-sky-500">Hub</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-sky-500 bg-sky-50/50 dark:bg-sky-950/20'
                      : 'text-slate-600 hover:text-sky-500 dark:text-slate-300 dark:hover:text-sky-400'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Right Action Icons (Theme, Notifications, Profile) */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {userRole !== 'Guest' ? (
              <>
                {/* Notifications Bell */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowNotificationDropdown(!showNotificationDropdown);
                      setShowProfileDropdown(false);
                    }}
                    className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Bell className="h-5 w-5" />
                    {unreadNotifications.length > 0 && (
                      <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                      </span>
                    )}
                  </button>

                  {/* Notifications Dropdown */}
                  {showNotificationDropdown && (
                    <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white dark:bg-slate-800 shadow-xl ring-1 ring-black/5 py-1 z-50 border border-slate-100 dark:border-slate-700 animate-in fade-in slide-in-from-top-3 duration-200">
                      <div className="px-4 py-2 font-display font-semibold text-sm border-b border-slate-100 dark:border-slate-700 flex justify-between items-center text-slate-800 dark:text-white">
                        <span>Notifications</span>
                        <span className="bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 text-xs px-2 py-0.5 rounded-full">
                          {unreadNotifications.length} New
                        </span>
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-xs text-slate-400">No notifications.</div>
                        ) : (
                          notifications.map((ntf) => (
                            <div
                              key={ntf.id}
                              className={`px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer border-b border-slate-50 dark:border-slate-700/30 ${
                                !ntf.read ? 'bg-sky-50/20 dark:bg-sky-950/5' : ''
                              }`}
                            >
                              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{ntf.title}</p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{ntf.message}</p>
                              <span className="text-[10px] text-slate-400 block mt-1">{ntf.date}</span>
                            </div>
                          ))
                        )}
                      </div>
                      <div className="px-4 py-1.5 text-center border-t border-slate-100 dark:border-slate-700">
                        <Link
                          to={getDashboardLink() || '/'}
                          onClick={() => setShowNotificationDropdown(false)}
                          className="text-xs text-sky-500 hover:text-sky-600 font-semibold"
                        >
                          View all in Dashboard
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowProfileDropdown(!showProfileDropdown);
                      setShowNotificationDropdown(false);
                    }}
                    className="flex items-center gap-1.5 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="h-8 w-8 rounded-lg bg-sky-500/10 text-sky-600 flex items-center justify-center font-semibold text-sm">
                      {userRole[0]}
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200 hidden md:block">
                      {userRole}
                    </span>
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  </button>

                  {showProfileDropdown && (
                    <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-800 shadow-xl ring-1 ring-black/5 py-1 z-50 border border-slate-100 dark:border-slate-700 animate-in fade-in slide-in-from-top-3 duration-200">
                      <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 text-xs text-slate-400">
                        Logged in as <strong className="text-slate-600 dark:text-slate-300 block text-sm mt-0.5">{userRole}</strong>
                      </div>
                      <Link
                        to={getDashboardLink() || '/'}
                        onClick={() => setShowProfileDropdown(false)}
                        className="flex px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                      >
                        My Dashboard
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex w-full text-left px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/auth/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-500"
                >
                  Log In
                </Link>
                <Link
                  to="/auth/signup"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-sky-500 hover:bg-sky-600 shadow-md shadow-sky-100 dark:shadow-none transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex items-center lg:hidden gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 animate-in slide-in-from-top-5 duration-200">
          <div className="space-y-1 px-4 py-3 pb-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:text-sky-500 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {item.name}
              </Link>
            ))}
            
            {userRole !== 'Guest' ? (
              <>
                <Link
                  to={getDashboardLink() || '/'}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-semibold text-sky-500 bg-sky-50/50 dark:bg-sky-950/20"
                >
                  My Dashboard ({userRole})
                </Link>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                <Link
                  to="/auth/login"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 text-center py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Log In
                </Link>
                <Link
                  to="/auth/signup"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 text-center py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
