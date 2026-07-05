import React from 'react';
import { 
  LayoutDashboard, Calendar, FileText, CreditCard, Settings, User, 
  Users, DollarSign, Activity, FileSpreadsheet, Layers, Bell, LogOut, Video
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

export const Sidebar = ({ activeTab, setActiveTab }) => {
  const { userRole, setUserRole, triggerToast } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUserRole('Guest');
    triggerToast('Logged Out', 'Successfully logged out.', 'info');
    navigate('/');
  };

  // Get menus based on user role
  const getMenuItems = () => {
    switch (userRole) {
      case 'Patient':
        return [
          { id: 'overview', name: 'Overview', icon: LayoutDashboard },
          { id: 'appointments', name: 'Appointments', icon: Calendar },
          { id: 'records', name: 'Medical Records', icon: FileText },
          { id: 'prescriptions', name: 'Prescriptions', icon: FileSpreadsheet },
          { id: 'billing', name: 'Bills & Payments', icon: CreditCard },
          { id: 'settings', name: 'Profile Settings', icon: Settings },
        ];
      case 'Doctor':
        return [
          { id: 'overview', name: 'Dashboard Overview', icon: LayoutDashboard },
          { id: 'appointments', name: 'Appointment List', icon: Calendar },
          { id: 'patients', name: 'Patient Database', icon: Users },
          { id: 'prescription', name: 'Issue Prescription', icon: FileText },
          { id: 'earnings', name: 'Earnings & Reports', icon: DollarSign },
          { id: 'settings', name: 'Availability & Info', icon: Settings },
        ];
      case 'Admin':
        return [
          { id: 'overview', name: 'Analytics Center', icon: LayoutDashboard },
          { id: 'doctors', name: 'Manage Doctors', icon: Activity },
          { id: 'patients', name: 'Manage Patients', icon: Users },
          { id: 'appointments', name: 'Manage Bookings', icon: Calendar },
          { id: 'billing', name: 'Financial Reports', icon: DollarSign },
          { id: 'content', name: 'Content & Banners', icon: Layers },
          { id: 'settings', name: 'Admin Settings', icon: Settings },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside className="w-full md:w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col min-h-screen md:min-h-0 md:h-auto transition-colors duration-300">
      
      {/* Title/Header */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-800">
        <span className="text-xs font-semibold text-sky-500 uppercase tracking-wider block font-display mb-1">
          {userRole} Workspace
        </span>
        <h2 className="text-lg font-bold text-slate-800 dark:text-white font-display truncate">
          {userRole === 'Patient' ? 'Patient Portal' : userRole === 'Doctor' ? 'Medical Center' : 'System Admin'}
        </h2>
      </div>

      {/* Navigation items */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25 dark:shadow-none'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-500'}`} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Footer Actions inside Sidebar */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span>Exit Workspace</span>
        </button>
      </div>

    </aside>
  );
};
