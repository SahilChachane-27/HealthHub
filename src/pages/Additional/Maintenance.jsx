import React from 'react';
import { Activity, ShieldAlert } from 'lucide-react';

export const Maintenance = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-md text-center space-y-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-xl">
        
        {/* Heartbeat pulse animation */}
        <div className="relative h-20 w-20 mx-auto flex items-center justify-center bg-amber-50 dark:bg-amber-950/20 text-amber-500 rounded-full shadow-inner animate-pulse">
          <ShieldAlert className="h-10 w-10 text-amber-500" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold font-display text-slate-800 dark:text-white leading-tight">Maintenance Mode</h1>
          <h2 className="text-sm font-bold text-slate-700 dark:text-slate-350 font-display uppercase tracking-wider">Scheduled System Diagnostics</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
            We are performing scheduled infrastructure upgrades to optimize database security and consult streams. We will be back online shortly.
          </p>
        </div>

        <div className="text-[10px] text-slate-450 italic">
          Estimated uptime: Under 45 minutes
        </div>

      </div>
    </div>
  );
};
