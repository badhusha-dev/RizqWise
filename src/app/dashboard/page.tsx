'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  ArrowUpRight, 
  Wallet, 
  ShieldCheck, 
  Gem, 
  Clock, 
  ChevronRight,
  TrendingDown,
  PieChart as PieChartIcon,
  Plus,
  ArrowRight,
  Sparkles,
  Lock,
  Leaf
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { formatCurrency, formatPercent } from '@/lib/utils';
import Link from 'next/link';

const performanceData = [
  { date: 'Jan', val: 45000 },
  { date: 'Feb', val: 52000 },
  { date: 'Mar', val: 48000 },
  { date: 'Apr', val: 61000 },
  { date: 'May', val: 59000 },
  { date: 'Jun', val: 68000 },
  { date: 'Jul', val: 72450 },
];

const quickActions = [
  { label: 'Invest in Sukuk', icon: <Lock className="text-emerald-500" />, href: '/dashboard/funds' },
  { label: 'Calculate Zakat', icon: <Gem className="text-[#D4AF37]" />, href: '/dashboard/zakat' },
  { label: 'Market Analysis', icon: <Sparkles className="text-blue-500" />, href: '/dashboard/advisor' },
  { label: 'Sadaqah Jariyah', icon: <Leaf className="text-emerald-600" />, href: '/dashboard/zakat' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div>
          <h1 className="text-5xl font-extrabold text-emerald-950 dark:text-emerald-50 mb-2 leading-tight tracking-tight">Salaam, <span className="text-[#0F9D58]">Ahmed Al-Fadel.</span></h1>
          <p className="text-gray-500 font-medium max-w-xl text-lg leading-relaxed">Your ethical wealth is growing steadily under Shariah-compliant audit.</p>
        </div>
        <div className="flex bg-emerald-50/50 p-2 rounded-2xl border border-emerald-500/5 group shadow-sm">
           <Button variant="outline" className="rounded-xl font-bold bg-white active:scale-95 transition-transform"><Clock className="w-4 h-4 mr-2" /> Last login: 2 hrs ago</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Net Worth', value: 72450.50, trend: +12.4, icon: <Wallet className="text-emerald-600" />, color: 'emerald' },
          { label: 'Total Gains', value: 8420.75, trend: +5.2, icon: <TrendingUp className="text-[#D4AF37]" />, color: 'gold' },
          { label: 'Pending Zakat', value: 1450.00, trend: null, icon: <Gem className="text-[#D4AF37]" />, color: 'amber' },
          { label: 'Active Assets', value: 12, trend: 0, icon: <ShieldCheck className="text-emerald-500" />, color: 'emerald' },
        ].map((stat, i) => (
          <Card key={i} className="group hover:shadow-2xl hover:shadow-emerald-900/10 transition-all duration-500 border-white/5 bg-white dark:bg-black/10 overflow-hidden relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
              <CardTitle className="text-[11px] font-black uppercase tracking-widest text-emerald-900/40">{stat.label}</CardTitle>
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center p-2 group-hover:scale-110 group-hover:bg-white transition-all shadow-sm">
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black text-emerald-950 dark:text-gray-100 mb-2">
                 {typeof stat.value === 'number' && stat.label !== 'Active Assets' ? formatCurrency(stat.value) : stat.value}
              </div>
              <div className="flex items-center gap-2">
                 {stat.trend !== null && (
                    <Badge variant={stat.trend >= 0 ? "halal" : "doubtful"} className="text-[9px] font-black uppercase tracking-wider px-2 py-0">
                       {stat.trend >= 0 ? '+' : ''}{stat.trend}%
                    </Badge>
                 )}
                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Since last quarter</p>
              </div>
            </CardContent>
            
            {/* Subtle glow effect */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/10 transition-colors" />
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-2xl shadow-emerald-950/5 relative overflow-hidden group">
          <CardHeader className="flex-row items-center justify-between p-10">
             <div>
                <CardTitle className="text-2xl font-black text-emerald-950">Wealth Trajectory</CardTitle>
                <CardDescription className="text-gray-500 font-medium">Monthly performance across all Shariah portfolios</CardDescription>
             </div>
             <div className="hidden sm:flex bg-emerald-50/50 p-1.5 rounded-2xl border border-emerald-500/5">
                {['6M', '1Y', 'All'].map((t) => (
                   <button key={t} className={`px-5 py-2 text-[10px] font-black rounded-xl transition-all ${t === '1Y' ? 'bg-white text-emerald-600 shadow-lg ring-1 ring-emerald-500/5' : 'text-gray-400 hover:text-emerald-500'}`}>{t}</button>
                ))}
             </div>
          </CardHeader>
          <CardContent className="h-[400px] p-6 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="performanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F9D58" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0F9D58" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dx={15} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip 
                   contentStyle={{backgroundColor: '#fff', borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)'}}
                   itemStyle={{color: '#0F9D58', fontWeight: 'bold'}}
                />
                <Area type="monotone" dataKey="val" stroke="#0F9D58" strokeWidth={5} fillOpacity={1} fill="url(#performanceGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-2xl shadow-emerald-950/5 h-full flex flex-col items-center justify-center p-12 text-center relative overflow-hidden group">
           {/* Geometric Pattern Overlay */}
           <div className="absolute inset-0 p-10 opacity-[0.02] pointer-events-none group-hover:scale-105 transition-transform duration-700">
              <Sparkles size={400} className="text-emerald-950" />
           </div>

           <div className="relative z-10">
              <div className="w-24 h-24 bg-emerald-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-emerald-600/30 group-hover:rotate-12 transition-transform">
                 <Gem size={40} className="text-white animate-pulse" />
              </div>
              <h3 className="text-3xl font-black text-emerald-950 mb-4 leading-tight">Advisor Insight</h3>
              <p className="text-gray-500 font-medium text-lg leading-relaxed mb-10">
                 "Ahmed, your current portfolio has a <span className="text-emerald-600 font-black">98.2%</span> Shariah compliance score. We suggest rebalancing your Sukuk holdings."
              </p>
              <Link href="/dashboard/advisor">
                 <Button className="w-full h-16 rounded-2xl bg-[#D4AF37] hover:bg-emerald-600 hover:text-white transition-all text-black font-black text-lg shadow-xl shadow-amber-500/10 active:scale-95 group/btn">
                    Chat with AI <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                 </Button>
              </Link>
           </div>
        </Card>
      </div>

      <div className="space-y-6">
         <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.4em] mb-4">Institutional Quick Actions</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickActions.map((action, i) => (
               <Link key={i} href={action.href}>
                  <Card className="group hover:bg-emerald-600 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-600/20 transition-all duration-400 cursor-pointer overflow-hidden p-8 border border-emerald-500/5 bg-white shadow-xl shadow-emerald-950/5">
                     <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-emerald-50 rounded-[1.5rem] flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all shadow-sm">
                           {action.icon}
                        </div>
                        <div>
                           <p className="text-lg font-black text-emerald-950 group-hover:text-white transition-colors leading-none mb-1">{action.label}</p>
                           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest group-hover:text-emerald-100 transition-colors">Instant Audit</p>
                        </div>
                     </div>
                  </Card>
               </Link>
            ))}
         </div>
      </div>
    </div>
  );
}
