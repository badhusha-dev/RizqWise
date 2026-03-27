'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calculator, 
  History, 
  ArrowUpRight, 
  ShieldCheck, 
  Gem, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  ExternalLink,
  ChevronRight,
  TrendingDown,
  Lock,
  Leaf
} from 'lucide-react';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { motion } from 'framer-motion';

const zakatItems = [
  { name: 'Cash & Savings', balance: 12450.00, zakatRate: 2.5, due: 311.25, icon: <Lock className="text-emerald-600" /> },
  { name: 'Mutual Funds & Equities', balance: 34500.00, zakatRate: 2.5, due: 862.50, icon: <Gem className="text-[#D4AF37]" /> },
  { name: 'Gold & Precious Metals', balance: 11470.00, zakatRate: 2.5, due: 286.75, icon: <ShieldCheck className="text-amber-600" /> },
];

export default function ZakatPage() {
  const totalDue = zakatItems.reduce((acc, item) => acc + item.due, 0);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="flex flex-col gap-4">
           <h1 className="text-5xl font-extrabold text-emerald-950 dark:text-emerald-50 mb-2 leading-tight">Zakat Management</h1>
           <p className="text-gray-500 font-medium max-w-2xl text-lg leading-relaxed">
              Calculate and fulfill your third pillar of Islam with precision. RizqWise helps you accurately separate your wealth for purification.
           </p>
        </div>
        
        <div className="flex bg-emerald-50/50 p-2 rounded-2xl border border-emerald-500/5 group shadow-sm">
           <Button variant="outline" className="rounded-xl font-bold bg-white active:scale-95 transition-transform">
              <History className="w-4 h-4 mr-2" /> View History
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 shadow-2xl shadow-emerald-950/5 border-emerald-500/10 bg-gradient-to-br from-white to-emerald-50 flex flex-col justify-center items-center p-12 relative overflow-hidden">
           {/* Decorative Islamic Background */}
           <div className="absolute top-0 left-0 w-full h-full p-10 opacity-5 pointer-events-none">
              <Calculator size={300} className="text-emerald-950" />
           </div>

           <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 bg-emerald-500 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-emerald-600/30 mb-8 border-4 border-white">
                 <Gem size={40} className="text-white animate-pulse" />
              </div>
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2 leading-none">Total Zakat Payable</h3>
              <div className="text-6xl font-black text-emerald-950 mb-6 flex items-start gap-1">
                 <span className="text-2xl mt-2">AED</span> {totalDue.toFixed(2)}
              </div>
              <Badge variant="gold" className="text-[12px] font-black uppercase tracking-widest px-8 py-2 shadow-amber-500/10 mb-10 cursor-default">
                 Calculated for 1446-1447 Hijri
              </Badge>
              
              <Button className="w-full h-16 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-lg shadow-xl shadow-emerald-600/20 active:scale-[0.98] transition-all">
                 Pay Full Zakat Now
              </Button>
           </div>
        </Card>

        <Card className="lg:col-span-2 shadow-2xl shadow-emerald-950/5 h-full flex flex-col">
           <CardHeader>
              <CardTitle className="text-2xl font-black text-emerald-950">Wealth Breakdown</CardTitle>
              <CardDescription className="text-gray-500">Separating your zakatable assets based on Shariah guidelines</CardDescription>
           </CardHeader>
           <CardContent className="space-y-6 pt-6">
              {zakatItems.map((item, i) => (
                <div key={item.name} className="p-8 rounded-[2rem] border border-emerald-500/5 bg-white hover:bg-emerald-50/30 group transition-all cursor-pointer">
                   <div className="flex justify-between items-center">
                      <div className="flex items-center gap-6">
                         <div className="w-16 h-16 rounded-3xl bg-emerald-50 flex items-center justify-center p-4 group-hover:scale-110 group-hover:bg-white shadow-sm transition-all shadow-emerald-500/5">
                            {item.icon}
                         </div>
                         <div>
                            <h4 className="text-xl font-bold text-emerald-950 leading-tight mb-1">{item.name}</h4>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Rate: {item.zakatRate}% of Net Value</p>
                         </div>
                      </div>
                      <div className="text-right">
                         <h4 className="text-2xl font-black text-emerald-950 mb-1">{formatCurrency(item.due)}</h4>
                         <p className="text-xs font-medium text-gray-400 underline underline-offset-4 decoration-emerald-500/20">of {formatCurrency(item.balance)}</p>
                      </div>
                   </div>
                </div>
              ))}
              
              <div className="mt-10 p-10 rounded-[2.5rem] bg-emerald-950 text-white relative overflow-hidden group">
                 {/* Circle pattern */}
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                    <ShieldCheck size={100} className="text-emerald-500" />
                 </div>
                 
                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative z-10">
                    <div>
                       <h4 className="text-2xl font-black text-white mb-2 leading-tight">Nisab Threshold</h4>
                       <p className="text-emerald-200/60 font-medium">Your current wealth is above the Nisab (AED 21,420).</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md px-8 py-6 rounded-[2rem] border border-white/5 flex flex-col items-center">
                       <p className="text-sm font-bold opacity-60 uppercase tracking-widest leading-none mb-2">Requirement Status</p>
                       <Badge variant="halal" className="px-6 py-2 bg-emerald-500 text-white font-black border-none shadow-lg shadow-emerald-500/20">Wajib (OBLIGATORY)</Badge>
                    </div>
                 </div>
              </div>
           </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
            { label: 'Asset Purification', icon: <TrendingDown size={20} />, color: 'emerald' },
            { label: 'Sadaqah Jariyah', icon: <Leaf size={20} />, color: 'emerald' },
            { label: 'Tax Deductions', icon: <CheckCircle2 size={20} />, color: 'emerald' },
            { label: 'Transparency', icon: <ExternalLink size={20} />, color: 'emerald' }
         ].map((tool, i) => (
            <Card key={i} className="group hover:bg-emerald-50 transition-all cursor-pointer p-8 relative overflow-hidden">
               <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mb-6 group-hover:bg-white shadow-sm transition-all text-emerald-600">
                  {tool.icon}
               </div>
               <h4 className="text-lg font-black text-emerald-950 mb-2 leading-tight">{tool.label}</h4>
               <p className="text-xs font-medium text-gray-500 leading-relaxed mb-6">Learn why this matters for your ethical growth plan.</p>
               <ChevronRight size={16} className="text-emerald-300 ml-auto translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
            </Card>
         ))}
      </div>
    </div>
  );
}
