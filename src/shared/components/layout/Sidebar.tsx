import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  ArrowLeftRight, 
  UserCheck, 
  Store, 
  Wallet, 
  Shield, 
  HelpCircle, 
  Settings,
  Plus,
  LogOut,
  LayoutDashboard,
  ShieldAlert
} from 'lucide-react';
import { cn } from '@/shared/utils';

const navItems = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Users', href: '/users', icon: UserCheck },
  { label: 'Verification', href: '/verification', icon: Shield },
  { label: 'Transfers', href: '/transfers', icon: ArrowLeftRight },
  { label: 'Marketplace', href: '/marketplace', icon: Store },
  { label: 'Wallet', href: '/wallet', icon: Wallet },
  { label: 'Analytics', href: '/analytics', icon: BarChart3 },
];

const footerItems = [
  { label: 'Support', href: '/support', icon: HelpCircle },
  { label: 'Settings', href: '/settings', icon: Settings },
  { label: 'Admin Terminal', href: '/admin/dashboard', icon: ShieldAlert },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-full z-50 w-64 border-r border-slate-200 bg-white shadow-ambient">
      <div className="px-6 py-8">
        <Link to="/" className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center text-white font-bold">
              FL
            </div>
            <h1 className="text-xl font-bold tracking-tighter text-navy-900">FlowX</h1>
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 ml-11">
            Institutional Suite
          </p>
        </Link>
      </div>

      <div className="px-5 mb-6">
        <Link 
          to="/transfer/new"
          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-navy-900 text-white rounded-lg font-semibold text-sm hover:bg-navy-800 transition-all shadow-ambient"
        >
          <Plus size={18} />
          New Transfer
        </Link>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "group flex items-center px-4 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200",
                isActive 
                  ? "bg-slate-50 text-teal-500 border-r-4 border-teal-500" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-navy-900"
              )}
            >
              <item.icon className={cn("mr-3 h-5 w-5", isActive ? "text-teal-500" : "text-slate-400 group-hover:text-navy-900")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-3 space-y-1">
        {footerItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className="flex items-center px-4 py-2 rounded-lg text-[13px] font-medium text-slate-500 hover:bg-slate-50 hover:text-navy-900 transition-all"
          >
            <item.icon className="mr-3 h-4 w-4 text-slate-400" />
            {item.label}
          </Link>
        ))}
        <button className="flex items-center w-full px-4 py-2 rounded-lg text-[13px] font-medium text-slate-500 hover:bg-slate-50 hover:text-navy-900 transition-all">
          <LogOut className="mr-3 h-4 w-4 text-slate-400" />
          Logout
        </button>
      </div>
    </aside>
  );
}

