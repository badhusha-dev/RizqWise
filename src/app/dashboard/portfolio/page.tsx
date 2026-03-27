'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  Briefcase, 
  ChevronRight, 
  Gem, 
  Lock, 
  Table as TableIcon,
  ArrowUpRight,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Cell, 
  Tooltip,
  PieChart,
  Pie
} from 'recharts';
import { formatCurrency, formatPercent } from '@/lib/utils';
import Link from 'next/link';

const portfolioFunds = [
  { id: '1', name: 'Al-Bahr Dividend Growth', invested: 14500, value: 16800, return: 15.8, share: 45, icon: <TrendingUp className="text-emerald-600" /> },
  { id: '2', name: 'Global Sukuk Income', invested: 12000, value: 12450, return: 3.75, share: 22, icon: <Lock className="text-[#D4AF37]" /> },
  { id: '4', name: 'Desert Balanced Portfolio', invested: 8000, value: 8420, return: 5.25, share: 18, icon: <Gem className="text-blue-500" /> },
  { id: '6', name: 'Halal Tech Index Fund', invested: 4500, value: 5800, return: 28.8, share: 15, icon: <Gem className="text-[#0B8A4C]" /> },
];

const sectorData = [
  { name: 'Technology', value: 45000, color: '#0F9D58' },
  { name: 'Healthcare', value: 32000, color: '#D4AF37' },
  { name: 'Energy', value: 12000, color: '#0f7641' },
  { name: 'Consumer', value: 8000, color: '#F1C40F' },
];

export default function PortfolioPage() {
  const totalValue = portfolioFunds.reduce((acc, f) => acc + f.value, 0);
  const totalInvested = portfolioFunds.reduce((acc, f) => acc + f.invested, 0);
  const totalProfit = totalValue - totalInvested;
  const totalReturn = (totalProfit / totalInvested) * 100;

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div>
          <h1 className="text-5xl font-extrabold text-emerald-950 dark:text-emerald-50 mb-2 leading-tight">Your Portfolio</h1>
          <p className="text-gray-500 font-medium max-w-xl text-lg leading-relaxed">Tracking your ethical wealth growth across Shariah-compliant asset classes.</p>
        </div>
        <div className="flex gap-4">
           <Button className="h-14 px-8 rounded-2xl bg-[#0F9D58] hover:bg-emerald-700 text-white font-black shadow-xl shadow-emerald-500/20 active:scale-95 transition-transform group">
              <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-500" /> Add Investment
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         <Card className="p-10 shadow-2xl shadow-emerald-950/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none -z-10 group-hover:scale-110 transition-transform">
               <Briefcase size={200} className="text-emerald-950" />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-3">Net Worth (Equity)</p>
            <h3 className="text-5xl font-black text-emerald-950 leading-tight mb-6">{formatCurrency(totalValue)}</h3>
            <div className="flex items-center gap-3">
               <div className="bg-emerald-50 rounded-xl px-4 py-2 flex items-center gap-2 border border-emerald-500/10 transition-all hover:bg-emerald-500 hover:text-white group/badge cursor-default">
                  <TrendingUp size={16} className="text-emerald-600 group-hover/badge:text-white" />
                  <span className="text-xs font-black">+{formatCurrency(totalProfit)}</span>
               </div>
               <Badge variant="halal" className="px-4 py-1.5 font-black text-[10px] uppercase tracking-widest border-emerald-500/30">
                  {formatPercent(totalReturn)} ROI
               </Badge>
            </div>
         </Card>

         <Card className="lg:col-span-2 shadow-2xl shadow-emerald-950/5 p-1 relative overflow-hidden flex flex-col justify-center items-center">
            {/* Sector Bar Chart */}
            <div className="h-48 w-full px-10 relative z-10">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sectorData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dy={10} />
                    <Tooltip 
                       cursor={{fill: 'rgba(15, 157, 88, 0.05)'}}
                       contentStyle={{backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}}
                       itemStyle={{color: '#0F9D58', fontWeight: 'bold'}}
                    />
                    <Bar dataKey="value" radius={[10, 10, 10, 10]} barSize={40}>
                       {sectorData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                       ))}
                    </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
            <div className="flex gap-8 mt-4 relative z-10">
                {sectorData.map((s, i) => (
                   <div key={i} className="flex items-center gap-2">
                       <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: s.color}} />
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{s.name}</span>
                   </div>
                ))}
            </div>
         </Card>
      </div>

      <Card className="shadow-2xl shadow-emerald-950/5 border-emerald-500/5 overflow-hidden">
         <CardHeader className="p-10 border-b border-emerald-500/5 flex-row items-center justify-between bg-white dark:bg-black/20">
            <div>
               <CardTitle className="text-2xl font-black text-emerald-950 flex items-center gap-4">
                  <TableIcon className="text-emerald-600" /> Current Holdings
               </CardTitle>
               <CardDescription className="text-gray-500 font-medium pt-1">Detailed performance tracking per instrument</CardDescription>
            </div>
            <div className="flex gap-2">
               <Button variant="outline" size="sm" className="rounded-xl font-bold bg-white text-xs border-emerald-500/10 hover:bg-emerald-50 active:scale-95 transition-transform px-6">Export All</Button>
               <Button variant="primary" size="sm" className="rounded-xl font-bold text-xs px-6 shadow-emerald-500/20 active:scale-95 transition-transform">Filter View</Button>
            </div>
         </CardHeader>
         <CardContent className="p-0">
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                     <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest">Investment Name</th>
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest">Invested Principal</th>
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest">Current Value</th>
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest">Total ROI</th>
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest text-right">Actions</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-500/5">
                     {portfolioFunds.map((fund, i) => (
                        <tr key={i} className="group hover:bg-emerald-50 transition-all cursor-default">
                           <td className="px-10 py-8">
                              <div className="flex items-center gap-5">
                                 <div className="w-14 h-14 bg-white border border-emerald-500/10 rounded-2xl flex items-center justify-center p-3 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-sm">
                                    {fund.icon}
                                 </div>
                                 <div>
                                    <p className="text-lg font-black text-emerald-950 group-hover:text-emerald-700 transition-colors leading-none mb-1">{fund.name}</p>
                                    <Badge variant="halal" className="text-[9px] uppercase font-black px-2 py-0 border-emerald-500/10">SHARIAH AUDITED</Badge>
                                 </div>
                              </div>
                           </td>
                           <td className="px-10 py-8 text-sm font-bold text-gray-500">{formatCurrency(fund.invested)}</td>
                           <td className="px-10 py-8">
                              <p className="text-lg font-black text-emerald-950">{formatCurrency(fund.value)}</p>
                              <p className="text-[10px] font-black text-gray-400 leading-none mt-1">Allocation: {fund.share}%</p>
                           </td>
                           <td className="px-10 py-8">
                              <div className="flex items-center gap-3">
                                 <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black ${fund.return >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
                                    {fund.return >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                    {fund.return >= 0 ? "+" : ""}{fund.return}%
                                 </div>
                                 <p className={`text-[10px] font-black tracking-widest ${fund.return >= 0 ? "text-emerald-400" : "text-red-300"}`}>
                                    {fund.return >= 0 ? "+" : "-"}{formatCurrency(Math.abs(fund.value - fund.invested))}
                                 </p>
                              </div>
                           </td>
                           <td className="px-10 py-8 text-right">
                              <div className="flex justify-end gap-3">
                                 <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-white hover:text-emerald-600 transition-all active:scale-95 shadow-none group-hover:shadow-md">
                                    <ArrowUpRight size={20} />
                                 </Button>
                                 <Button variant="outline" size="icon" className="w-10 h-10 rounded-xl bg-white border-emerald-500/10 group/sub shadow-none group-hover:shadow-md">
                                    <ChevronRight size={20} className="text-emerald-300 group-hover/sub:text-emerald-600 transition-colors" />
                                 </Button>
                              </div>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </CardContent>
         <CardFooter className="p-10 bg-slate-50/50 justify-center">
             <Button variant="link" className="text-emerald-600 font-black text-sm uppercase tracking-widest active:scale-95 transition-transform group">
                Download Periodic Compliance Certificate <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </Button>
         </CardFooter>
      </Card>
    </div>
  );
}
