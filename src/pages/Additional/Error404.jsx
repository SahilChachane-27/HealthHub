import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight } from 'lucide-react';

export const Error404 = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-md text-center space-y-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-xl">
        
        {/* Heartbeat pulse animation */}
        <div className="relative h-20 w-20 mx-auto flex items-center justify-center bg-sky-50 dark:bg-sky-950/20 text-sky-500 rounded-full shadow-inner animate-pulse">
          <Activity className="h-10 w-10 text-sky-500" />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-black font-display text-slate-800 dark:text-white leading-tight">404 Error</h1>
          <h2 className="text-lg font-bold text-slate-700 dark:text-slate-300 font-display">Clinical Record Disconnected</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
            The page you are trying to view does not exist or has been archived in our records system.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-5 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-sky-100 dark:shadow-none transition-colors"
        >
          <span>Return to Home</span>
          <ArrowRight className="h-4 w-4" />
        </Link>

      </div>
    </div>
  );
};
