'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  ShieldCheck, 
  ArrowLeft, 
  Plus, 
  Lock,
  PieChart as PieChartIcon,
  Globe,
  Table as TableIcon,
  AlertCircle,
  FileText,
  Gem,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { formatCurrency, formatPercent } from '@/lib/utils';
import Link from 'next/link';

const performanceData = [
  { date: 'Jan 2024', val: 1.05 },
  { date: 'Feb 2024', val: 1.15 },
  { date: 'Mar 2024', val: 1.10 },
  { date: 'Apr 2024', val: 1.25 },
  { date: 'May 2024', val: 1.35 },
  { date: 'Jun 2024', val: 1.30 },
  { date: 'Jul 2024', val: 1.42 },
];

const assetAllocation = [
  { name: 'Technology', value: 45, color: '#0F9D58' },
  { name: 'Healthcare', value: 30, color: '#D4AF37' },
  { name: 'Emerging Markets', value: 15, color: '#0f7641' },
  { name: 'Others', value: 10, color: '#F1C40F' },
];

const topHoldings = [
  { name: 'Microsoft Corp (Halal Index)', weight: '8.4%', sector: 'Technology' },
  { name: 'TSMC ADR', weight: '6.2%', sector: 'Technology' },
  { name: 'Alphabet Inc Cl A', weight: '5.8%', sector: 'Technology' },
  { name: 'Johnson & Johnson', weight: '4.5%', sector: 'Healthcare' },
  { name: 'Visa Inc Cl A', weight: '3.9%', sector: 'Financials' },
];

export default function FundDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="flex flex-col gap-6">
           <Link href="/dashboard/funds">
              <Button variant="ghost" className="bg-white/50 border border-emerald-500/10 text-emerald-950 font-black rounded-xl text-xs uppercase tracking-widest px-6 h-10 group active:scale-95 transition-transform shadow-sm">
                 <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Funds
              </Button>
           </Link>
           
           <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-4">
                 <h1 className="text-5xl font-extrabold text-emerald-950 dark:text-emerald-50 leading-tight">Al-Bahr Dividend Growth</h1>
                 <Badge variant="halal" className="text-sm font-black uppercase tracking-widest px-6 py-2 shadow-emerald-500/10 border-emerald-500 transition-all cursor-default">
                    Verified Halal
                 </Badge>
              </div>
              <p className="text-gray-500 font-medium max-w-2xl text-lg leading-relaxed">
                 A high-growth equity fund targeting Shariah-compliant global dividends and long-term capital appreciation. Al-Bahr screens for ethical and sustainable business practices.
              </p>
           </div>
        </div>

        <div className="flex flex-col gap-4 min-w-[300px]">
           <Card className="bg-gradient-to-tr from-emerald-50 to-white border-emerald-500/10 shadow-xl shadow-emerald-950/5">
              <CardContent className="p-8">
                 <div className="flex justify-between items-center mb-6">
                    <div>
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-none">NAV Price</p>
                       <p className="text-4xl font-black text-emerald-950">{formatCurrency(1.42)}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-none">1Y Return</p>
                       <p className="text-2xl font-black text-emerald-600">+12.4%</p>
                    </div>
                 </div>
                 
                 <Button className="w-full bg-[#0F9D58] hover:bg-[#0BA65A] text-white font-black h-16 rounded-[1.5rem] shadow-2xl shadow-emerald-600/30 flex items-center justify-center gap-3 text-lg group active:scale-[0.98] transition-all">
                    Invest Now <Plus size={24} className="group-hover:rotate-90 transition-transform duration-500" />
                 </Button>
              </CardContent>
           </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-2xl shadow-emerald-950/5 relative overflow-hidden">
          <CardHeader className="flex-row items-center justify-between">
             <div>
                <CardTitle className="flex items-center gap-3">Historical Performance</CardTitle>
                <CardDescription>NAV trend of Al-Bahr over the last cycle</CardDescription>
             </div>
             <div className="flex bg-emerald-50 p-1.5 rounded-2xl border border-emerald-500/10">
                {['1M', '6M', '1Y', '5Y', 'All'].map((t) => (
                  <button key={t} className={`px-4 py-2 text-[10px] font-black rounded-xl transition-all ${t === '1Y' ? 'bg-white text-emerald-600 shadow-md' : 'text-gray-500 hover:text-emerald-600'}`}>
                     {t}
                  </button>
                ))}
             </div>
          </CardHeader>
          <CardContent className="h-[400px] pt-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="navGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F9D58" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0F9D58" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dy={15} />
                <YAxis dataKey="val" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dx={15} />
                <Tooltip 
                   contentStyle={{backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}}
                   itemStyle={{color: '#0F9D58', fontWeight: 'bold'}}
                />
                <Area type="monotone" dataKey="val" stroke="#0F9D58" strokeWidth={5} fillOpacity={1} fill="url(#navGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-2xl shadow-emerald-950/5 min-h-[500px] flex flex-col">
           <CardHeader>
              <CardTitle className="flex items-center gap-3">Asset Allocation</CardTitle>
              <CardDescription>Sector-wise breakdown of current holdings</CardDescription>
           </CardHeader>
           <CardContent className="flex-1 flex flex-col items-center justify-center -mt-10">
              <div className="h-64 w-full relative">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={assetAllocation}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={100}
                        paddingAngle={8}
                        dataKey="value"
                        stroke="none"
                      >
                        {assetAllocation.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                 </ResponsiveContainer>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                    <PieChartIcon className="w-6 h-6 text-gray-300 mx-auto mb-2" />
                    <p className="text-xl font-black text-emerald-950">100%</p>
                 </div>
              </div>
              
              <div className="w-full space-y-4 px-4 mt-8">
                 {assetAllocation.map((item) => (
                    <div key={item.name} className="flex justify-between items-center group cursor-pointer hover:bg-emerald-50/50 p-2.5 rounded-2xl transition-all">
                       <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}} />
                          <span className="text-sm font-bold text-gray-600 group-hover:text-emerald-950">{item.name}</span>
                       </div>
                       <span className="text-sm font-black text-emerald-950">{item.value}%</span>
                    </div>
                 ))}
              </div>
           </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <Card className="shadow-2xl shadow-emerald-950/5">
            <CardHeader>
               <CardTitle className="flex items-center gap-3 text-emerald-950"><TableIcon className="w-5 h-5" /> Top Principal Holdings</CardTitle>
               <CardDescription>Companies passing highest Shariah conviction tests</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="overflow-hidden rounded-3xl border border-emerald-500/5">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="bg-emerald-50">
                           <th className="px-6 py-4 text-[10px] font-black text-emerald-900 uppercase tracking-widest">Holding Name</th>
                           <th className="px-6 py-4 text-[10px] font-black text-emerald-900 uppercase tracking-widest">Sector</th>
                           <th className="px-6 py-4 text-[10px] font-black text-emerald-900 uppercase tracking-widest text-right">Weight</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-emerald-500/5">
                        {topHoldings.map((h, i) => (
                           <tr key={h.name} className="group hover:bg-emerald-50/30 transition-all cursor-default">
                              <td className="px-6 py-5 text-sm font-bold text-emerald-950">{h.name}</td>
                              <td className="px-6 py-5">
                                 <Badge variant="default" className="text-[10px] uppercase font-black px-3 py-1 bg-white border-emerald-500/10 text-emerald-700">
                                    {h.sector}
                                 </Badge>
                              </td>
                              <td className="px-6 py-5 text-sm font-black text-emerald-600 text-right">{h.weight}</td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </CardContent>
         </Card>

         <Card className="shadow-2xl shadow-emerald-950/5 bg-gradient-to-br from-[#0F9D58] to-[#0A6A3C] border-none text-white relative overflow-hidden overflow-y-auto">
            {/* Geometric Pattern */}
            <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
               <Gem size={250} className="text-white" />
            </div>

            <CardHeader className="relative z-10 p-10">
               <CardTitle className="text-white text-3xl font-black mb-2 flex items-center gap-4">
                  Shariah Governance
                  <CheckCircle2 className="text-[#D4AF37] w-8 h-8" />
               </CardTitle>
               <CardDescription className="text-emerald-100 text-lg">Detailed compliance audit status</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 px-10">
               <div className="grid grid-cols-2 gap-4 mb-10">
                  {[
                     { label: 'Halal Certification', val: 'Active', color: 'emerald' },
                     { label: 'Debt to Asset Ratio', val: '24.2%', color: 'white' },
                     { label: 'Non-Halal Income', val: '0.0%', color: 'gold' },
                     { label: 'Purification needed', val: '0.00 AED', color: 'white' },
                  ].map((stat, i) => (
                     <div key={i} className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/5 group hover:bg-white/20 transition-all">
                        <p className="text-emerald-100 text-[10px] font-black uppercase tracking-widest mb-2 opacity-60 leading-none">{stat.label}</p>
                        <p className={cn("text-2xl font-black", stat.color === 'gold' ? "text-[#D4AF37]" : "text-white")}>{stat.val}</p>
                     </div>
                  ))}
               </div>
               
               <div className="p-8 rounded-[2rem] bg-white text-black mb-10 shadow-2xl">
                  <div className="flex items-center gap-4 mb-4">
                     <AlertCircle className="text-emerald-600 w-6 h-6" />
                     <h4 className="text-lg font-black text-emerald-950 leading-tight">Investment Thesis</h4>
                  </div>
                  <p className="text-gray-500 text-sm font-medium leading-relaxed">
                     The Shariah Advisory Council has reviewed Al-Bahr and confirmed all underlying assets follow the AAOIFI Shariah standards. No investment is made in tobacco, alcohol, interest-based banking, or gambling.
                  </p>
               </div>
               
               <Button className="w-full bg-emerald-700/50 hover:bg-emerald-700 hover:text-white border border-white/10 backdrop-blur-md text-white font-black h-16 rounded-2xl flex items-center justify-center gap-3 transition-all mb-10 active:scale-95 shadow-xl">
                  <FileText size={20} /> View Annual Audit Report (PDF)
               </Button>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
