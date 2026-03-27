'use client';

import React, { useState } from 'react';
import { FundCard } from '@/components/funds/fund-card';
import { Input } from '@/components/ui/input'; // Placeholder for consistency, I'll create it or use raw
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Filter, 
  ArrowUpRight, 
  ChevronDown, 
  Leaf, 
  Globe, 
  Gem,
  LayoutGrid,
  List,
  Plus
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const funds = [
  { id: '1', name: 'Al-Bahr Dividend Growth', type: 'Equity', risk: 'Medium', nav: 1.42, return1Y: 12.4, data: [{v:10}, {v:30}, {v:20}, {v:50}, {v:40}, {v:80}, {v:65}] as any[] },
  { id: '2', name: 'Global Sukuk Income', type: 'Sukuk', risk: 'Low', nav: 10.20, return1Y: 6.8, data: [{v:20}, {v:25}, {v:22}, {v:30}, {v:28}, {v:32}, {v:35}] as any[] },
  { id: '3', name: 'Pioneer Gold ETF', type: 'Gold', risk: 'Medium', nav: 245.5, return1Y: 15.2, data: [{v:10}, {v:40}, {v:20}, {v:80}, {v:50}, {v:120}, {v:110}] as any[] },
  { id: '4', name: 'Desert Balanced Portfolio', type: 'Balanced', risk: 'Medium', nav: 4.80, return1Y: 8.5, data: [{v:30}, {v:35}, {v:40}, {v:45}, {v:48}, {v:52}, {v:55}] as any[] },
  { id: '5', name: 'Oasis Real Estate REIT', type: 'Equity', risk: 'High', nav: 15.60, return1Y: -2.4, data: [{v:50}, {v:60}, {v:40}, {v:55}, {v:45}, {v:40}, {v:35}] as any[] },
  { id: '6', name: 'Halal Tech Index Fund', type: 'Equity', risk: 'High', nav: 2.15, return1Y: 24.1, data: [{v:10}, {v:80}, {v:40}, {v:150}, {v:120}, {v:200}, {v:240}] as any[] },
];

export default function FundsPage() {
  const [filter, setFilter] = useState('All');

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-emerald-950 dark:text-emerald-50 mb-2">Halal Fund Marketplace</h1>
          <p className="text-gray-500 font-medium max-w-xl">Curated Shariah-compliant opportunities screened by our expert ethical board.</p>
        </div>
        
        <div className="flex items-center gap-3 bg-emerald-50/50 p-2 rounded-2xl border border-emerald-500/5 group shadow-sm transition-shadow focus-within:shadow-md">
           <div className="flex bg-white rounded-xl shadow-sm overflow-hidden border border-emerald-500/10">
              <button className="p-3 bg-emerald-500 text-white transition-colors"><LayoutGrid size={18} /></button>
              <button className="p-3 text-gray-400 hover:text-emerald-500 transition-colors border-l border-emerald-500/10"><List size={18} /></button>
           </div>
           <Button variant="outline" className="rounded-xl font-bold bg-white active:scale-95 transition-transform"><Plus className="w-4 h-4 mr-2" /> Custom Plan</Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex flex-wrap gap-2">
           {['All Funds', 'Equity', 'Sukuk', 'Gold', 'Balanced'].map((item) => (
             <Button 
                key={item} 
                variant={filter === item ? "primary" : "outline"} 
                size="sm"
                className={`rounded-xl font-black text-xs uppercase tracking-widest px-6 transition-all shadow-none ${filter === item ? 'shadow-lg shadow-emerald-500/20' : 'bg-white hover:bg-emerald-50/50 border-emerald-500/10 text-emerald-700'}`}
                onClick={() => setFilter(item)}
             >
                {item}
             </Button>
           ))}
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
           <div className="relative flex-grow md:flex-grow-0 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search by fund name..." 
                className="h-11 w-full md:w-64 pl-12 pr-6 rounded-2xl bg-white border border-emerald-500/10 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/30 transition-all text-sm font-medium shadow-sm"
              />
           </div>
           <Button variant="outline" size="icon" className="h-11 w-11 rounded-2xl border-emerald-500/10 bg-white group shadow-sm active:scale-95 transition-transform">
              <Filter className="w-5 h-5 text-gray-500 group-hover:text-emerald-600 transition-colors" />
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {funds.map((fund) => (
          <FundCard key={fund.id} {...fund as any} id={fund.id} />
        ))}
      </div>

      {/* Featured Insight Banner */}
      <div className="mt-20 p-12 rounded-[3.5rem] bg-emerald-950 text-white relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-105 transition-transform duration-700">
            <Globe size={300} className="text-emerald-500" />
         </div>
         
         <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/5 text-[10px] uppercase font-black tracking-widest text-[#D4AF37] mb-6 shadow-xl">
               <Gem size={14} className="animate-pulse" /> Trending Opportunities
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
               Discover Global <span className="text-emerald-400 underline decoration-[#D4AF37] underline-offset-8">Sukuk Indices</span>
            </h2>
            <p className="text-white/60 text-lg font-medium leading-relaxed mb-10">
               Experience stable, Shariah-compliant returns through institutional-grade government and corporate infrastructure projects.
            </p>
            <div className="flex gap-4">
              <Button className="bg-[#D4AF37] hover:bg-emerald-400 text-black font-black px-8 h-14 rounded-2xl active:scale-95 transition-transform">
                 Learn More <ArrowUpRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/5 font-black border border-white/10 px-8 h-14 rounded-2xl transition-all">
                 View All Sukuk
              </Button>
            </div>
         </div>
      </div>
    </div>
  );
}
