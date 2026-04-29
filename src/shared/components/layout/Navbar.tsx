import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, HelpCircle, Menu, X, LayoutDashboard, UserCheck, Shield, ArrowLeftRight, Store, Wallet, BarChart3, LogOut, ShieldAlert } from 'lucide-react';
import { cn } from '@/shared/utils';

const navItems = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Users', href: '/users', icon: UserCheck },
  { label: 'Verification', href: '/verification', icon: Shield },
  { label: 'Transfers', href: '/transfers', icon: ArrowLeftRight },
  { label: 'Marketplace', href: '/marketplace', icon: Store },
  { label: 'Wallet', href: '/wallet', icon: Wallet },
  { label: 'Analytics', href: '/analytics', icon: BarChart3 },
  { label: 'Admin Terminal', href: '/admin/dashboard', icon: ShieldAlert },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between">
      <div className="flex items-center gap-8 flex-1">
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
        <div className="hidden lg:flex items-center bg-surface-low rounded-full px-4 py-2 border border-slate-100 max-w-md w-full focus-within:ring-2 focus-within:ring-teal-500/20 transition-all">
          <Search className="text-slate-400 h-4 w-4 shrink-0" />
          <input 
            type="text" 
            placeholder="Search transactions, users..." 
            className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full outline-none placeholder:text-slate-400 h-5"
          />
        </div>
        <div className="lg:hidden text-lg font-bold tracking-tighter text-navy-900 border-l-4 border-teal-500 pl-2">FlowX</div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-error rounded-full ring-2 ring-white" />
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors hidden sm:block">
          <HelpCircle size={20} />
        </button>
        
        <div className="w-px h-6 bg-slate-200 mx-2 hidden sm:block" />
        
        <button className="flex items-center gap-3 hover:bg-slate-50 rounded-lg p-1 pr-3 transition-all">
          <div className="w-8 h-8 rounded-full bg-surface-dim overflow-hidden border border-slate-200">
            <img 
              src="https://picsum.photos/seed/user123/100/100" 
              alt="User" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-[13px] font-bold text-navy-900 leading-tight">Tariq J.</p>
            <p className="text-[11px] text-slate-500 leading-tight">Profile Settings</p>
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 z-[60] bg-navy-900/40 backdrop-blur-sm lg:hidden transition-all duration-300",
        isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      )} onClick={() => setIsMobileMenuOpen(false)}>
        <aside 
          className={cn(
            "fixed inset-y-0 left-0 w-72 bg-white flex flex-col shadow-2xl transition-transform duration-300 ease-out",
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="h-16 px-6 flex items-center justify-between border-b border-slate-100">
             <div className="text-xl font-bold tracking-tighter text-navy-900 border-l-4 border-teal-500 pl-2">FlowX</div>
             <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 -mr-2 text-slate-400 hover:text-navy-900">
               <X size={24} />
             </button>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                    isActive ? "bg-teal-50 text-teal-600 border border-teal-100" : "text-slate-500 hover:bg-slate-50"
                  )}
                >
                  <item.icon size={20} className={isActive ? "text-teal-600" : "text-slate-400"} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold text-slate-500 hover:bg-error/5 hover:text-error transition-all">
              <LogOut size={20} className="text-slate-400" />
              Logout
            </button>
          </div>
        </aside>
      </div>
    </header>
  );
}
