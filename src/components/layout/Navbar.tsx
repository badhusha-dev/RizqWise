'use client';

import React from 'react';
import { 
  Search, 
  Bell, 
  User, 
  Settings, 
  Gem, 
  ExternalLink,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <nav className="h-20 bg-white/50 backdrop-blur-md border-b border-emerald-500/10 px-10 flex items-center justify-between sticky top-0 z-40 dark:bg-black/50 dark:border-white/5">
      <div className="flex items-center gap-10">
        <div className="text-xl font-bold flex flex-col">
          <span className="text-sm font-black text-gray-500 uppercase tracking-widest leading-none mb-1">Status</span>
          <div className="flex items-center gap-2">
            <Badge variant="halal" className="text-[10px] font-black uppercase tracking-wider py-1 px-3 shadow-emerald-500/10">Shariah Compliant</Badge>
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping shadow-lg shadow-emerald-500/50" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Live Audit Tracking</span>
          </div>
        </div>
        
        <div className="hidden lg:flex relative items-center group">
          <Search className="absolute left-4 w-4 h-4 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search funds, sukuk, or gold assets..." 
            className="h-11 w-96 pl-12 pr-6 rounded-2xl bg-emerald-50/50 border border-emerald-500/5 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:bg-white focus:border-emerald-500/30 transition-all text-sm font-medium dark:bg-black/20 dark:border-white/5 dark:focus:bg-black"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1 bg-emerald-50 border border-emerald-500/10 px-4 py-1.5 rounded-full dark:bg-emerald-950/20">
           <Gem className="w-4 h-4 text-[#D4AF37] animate-pulse" />
           <span className="text-xs font-bold text-emerald-900 dark:text-emerald-100">Premium Member</span>
        </div>

        <div className="flex items-center gap-3 border-l border-emerald-500/10 pl-6 ml-2">
          <Button variant="ghost" size="icon" className="group rounded-full relative">
            <Bell className="w-5 h-5 text-gray-500 group-hover:text-emerald-600 transition-colors" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full border-2 border-white shadow-md animate-bounce group-hover:scale-110 active:scale-95 transition-transform" />
          </Button>
          
          <Button variant="ghost" size="icon" className="group rounded-full bg-emerald-50/50 hover:bg-emerald-100 transition-colors border border-emerald-500/5 shadow-sm active:scale-95">
             <User className="w-5 h-5 text-emerald-600" />
          </Button>
          
          <div className="hidden md:flex flex-col items-end">
             <p className="text-xs font-bold text-emerald-950 leading-none mb-1">Ahmed B. Salem</p>
             <p className="text-[10px] font-medium text-gray-400">Wealth Client ID: #92-421</p>
          </div>
          
          <ChevronDown className="w-4 h-4 text-gray-300 ml-1 hover:text-emerald-600 cursor-pointer" />
        </div>
      </div>
    </nav>
  );
}
