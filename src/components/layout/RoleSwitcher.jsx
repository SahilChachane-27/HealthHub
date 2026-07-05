import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Shield, User, Award, EyeOff, RotateCcw, AlertTriangle } from 'lucide-react';

export const RoleSwitcher = () => {
  const { userRole, setUserRole, triggerToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const handleRoleChange = (role) => {
    setUserRole(role);
    triggerToast('Role Updated', `Logged in as ${role}`, 'success');
  };

  const handleResetDatabase = () => {
    localStorage.clear();
    triggerToast('Database Reset', 'Cleared local storage database. Reloading...', 'info');
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <div className="fixed bottom-5 left-5 z-50">
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-900 text-sm font-semibold rounded-full shadow-2xl hover:scale-105 transition-all duration-200 cursor-pointer border border-slate-700/50 dark:border-sky-400"
      >
        <Settings className="h-4 w-4 animate-spin-slow" />
        <span>Switch User Role ({userRole})</span>
      </button>

      {/* Expanded Panel */}
      {isOpen && (
        <div className="absolute bottom-14 left-0 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 animate-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 mb-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-display">
              Reviewer Control Panel
            </h4>
            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">
              v1.0
            </span>
          </div>

          <div className="space-y-2">
            
            {/* Guest */}
            <button
              onClick={() => handleRoleChange('Guest')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                userRole === 'Guest'
                  ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30'
              }`}
            >
              <span className="flex items-center gap-2">
                <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                <span>Guest / Public</span>
              </span>
              <span className="text-[9px] text-slate-400 font-normal">No Auth</span>
            </button>

            {/* Patient */}
            <button
              onClick={() => handleRoleChange('Patient')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                userRole === 'Patient'
                  ? 'bg-sky-50 text-sky-600 dark:bg-sky-950/20 dark:text-sky-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30'
              }`}
            >
              <span className="flex items-center gap-2">
                <User className="h-3.5 w-3.5 text-sky-400" />
                <span>Patient Role</span>
              </span>
              <span className="text-[9px] text-sky-400 font-normal">Alex Johnson</span>
            </button>

            {/* Doctor */}
            <button
              onClick={() => handleRoleChange('Doctor')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                userRole === 'Doctor'
                  ? 'bg-teal-50 text-teal-600 dark:bg-teal-950/20 dark:text-teal-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30'
              }`}
            >
              <span className="flex items-center gap-2">
                <Award className="h-3.5 w-3.5 text-teal-400" />
                <span>Doctor Role</span>
              </span>
              <span className="text-[9px] text-teal-400 font-normal">Dr. Sterling</span>
            </button>

            {/* Admin */}
            <button
              onClick={() => handleRoleChange('Admin')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                userRole === 'Admin'
                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30'
              }`}
            >
              <span className="flex items-center gap-2">
                <Shield className="h-3.5 w-3.5 text-indigo-400" />
                <span>Admin Role</span>
              </span>
              <span className="text-[9px] text-indigo-400 font-normal">Full Access</span>
            </button>

            {/* Reset Database Button */}
            <button
              onClick={handleResetDatabase}
              className="w-full flex items-center justify-center gap-2 mt-4 px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/20 dark:hover:bg-rose-950/40 dark:text-rose-400 text-xs font-semibold rounded-lg border border-rose-200/50 dark:border-rose-900/30 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Local Database</span>
            </button>

          </div>
        </div>
      )}
    </div>
  );
};
