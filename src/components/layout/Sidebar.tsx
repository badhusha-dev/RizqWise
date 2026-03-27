'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  TableProperties, 
  Wallet, 
  Calculator, 
  History, 
  MessageSquareText, 
  Bell, 
  Settings,
  Gem,
  ChevronRight,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { label: 'Funds', icon: TableProperties, href: '/dashboard/funds' },
  { label: 'Portfolio', icon: Wallet, href: '/dashboard/portfolio' },
  { label: 'Zakat', icon: Calculator, href: '/dashboard/zakat' },
  { label: 'Transactions', icon: History, href: '/dashboard/transactions' },
  { label: 'AI Advisor', icon: MessageSquareText, href: '/dashboard/advisor' },
];

const secondaryItems = [
  { label: 'Notifications', icon: Bell, href: '/dashboard/notifications' },
  { label: 'Settings', icon: Settings, href: '/dashboard/settings' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-72 bg-gradient-to-b from-white via-emerald-50/10 to-white h-screen border-r border-emerald-500/10 flex flex-col p-6 sticky top-0 dark:from-black dark:to-transparent">
      {/* Brand logo */}
      <div className="flex items-center gap-3 mb-10 group px-2">
        <div className="w-10 h-10 bg-[#0F9D58] rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
          <Gem className="text-white w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
            RizqWise
          </span>
          <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest leading-none">
            Halal Wealth
          </span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-1 overflow-y-auto pr-2 custom-scrollbar">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-4">Menu</p>
        
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "group flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all relative",
                isActive 
                  ? "bg-white text-emerald-600 shadow-xl shadow-emerald-500/5 ring-1 ring-emerald-500/10 border border-emerald-500/10" 
                  : "text-gray-500 hover:bg-emerald-50/50 hover:text-emerald-600"
              )}>
                <item.icon className={cn("w-5 h-5", isActive ? "text-emerald-500" : "text-gray-400 group-hover:text-emerald-500")} />
                {item.label}
                {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
              </div>
            </Link>
          );
        })}

        <div className="my-6 border-t border-emerald-500/5" />
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-4">Account</p>

        {secondaryItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "group flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all relative",
                isActive 
                  ? "bg-white text-emerald-600 shadow-xl shadow-emerald-500/5 ring-1 ring-emerald-500/10 border border-emerald-500/10" 
                  : "text-gray-500 hover:bg-emerald-50/50 hover:text-emerald-600"
              )}>
                <item.icon className={cn("w-5 h-5", isActive ? "text-emerald-500" : "text-gray-400 group-hover:text-emerald-500")} />
                {item.label}
              </div>
            </Link>
          );
        })}
      </div>

      {/* User Mini Profile */}
      <div className="mt-auto space-y-4">
        <div className="p-4 rounded-3xl bg-gradient-to-tr from-[#0F9D58] to-[#0D8A4C] text-white flex flex-col gap-3 group relative overflow-hidden">
          {/* Subtle Islamic pattern background overlay */}
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
             <ShieldCheck size={80} />
          </div>
          
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full border-2 border-white/20 bg-emerald-700/50 flex items-center justify-center text-sm font-bold shadow-xl">
                AB
             </div>
             <div>
                <p className="text-sm font-bold leading-none mb-1">Ahmed Bin Salem</p>
                <div className="flex items-center gap-1">
                   <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
                   <p className="text-[10px] font-medium text-emerald-100 uppercase tracking-wider">Premium Plan</p>
                </div>
             </div>
          </div>
          
          <button className="w-full bg-white/10 hover:bg-white/20 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 border border-white/5 backdrop-blur-sm">
             <LogOut size={16} /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
