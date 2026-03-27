'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Bell, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Gem, 
  ShieldCheck, 
  ExternalLink,
  Info,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Zap,
  Lock,
  Leaf
} from 'lucide-react';
import { formatCurrency, formatPercent } from '@/lib/utils';

const notifications = [
  { id: '1', title: 'Investment Confirmation', desc: 'Your purchase of 45,000 AED in Al-Bahr Dividend Growth is complete.', type: 'investment', time: '2 hours ago', icon: <CheckCircle2 className="text-emerald-500" />, unread: true },
  { id: '2', title: 'NAV Update: Pioneer Gold ETF', desc: 'The NAV for your Gold holdings has increased by 1.2% since yesterday.', type: 'update', time: '5 hours ago', icon: <TrendingUp className="text-[#D4AF37]" />, unread: true },
  { id: '3', title: 'Zakat Reminder (Ramadan Q3)', desc: 'Your quarterly zakat for Hijri 1446 is now due for calculation.', type: 'alert', time: 'Yesterday', icon: <Gem className="text-[#D4AF37]" />, unread: false },
  { id: '4', title: 'New Shariah Opportunity', desc: 'RizqWise AI has detected a new Sukuk index matching your risk profile.', type: 'ai', time: '2 days ago', icon: <Sparkles className="text-emerald-500" />, unread: false },
  { id: '5', title: 'Withdrawal Processing', desc: 'Your bank transfer of 2,000 AED to Al Rajhi bank is currently being audited.', type: 'security', time: '3 days ago', icon: <AlertCircle className="text-orange-500" />, unread: false },
  { id: '6', title: 'System Maintenance', desc: 'Brief maintenance on our audit node tonight between 02:00 and 04:00 SAR.', type: 'info', time: '4 days ago', icon: <Info className="text-blue-500" />, unread: false },
];

export default function NotificationsPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5">
      <div className="flex flex-row justify-between items-end gap-10">
        <div className="flex flex-col gap-4">
           <h1 className="text-5xl font-extrabold text-emerald-950 dark:text-emerald-50 mb-2 leading-tight">Notifications</h1>
           <p className="text-gray-500 font-medium max-w-xl text-lg leading-relaxed">Stay updated with your ethical prosperity and security audits.</p>
        </div>
        <div className="flex gap-4">
           <Button variant="ghost" className="rounded-xl font-black text-xs uppercase tracking-widest px-8 h-12 bg-white/50 border border-emerald-500/10 active:scale-95 transition-transform shadow-sm">
              Mark all read
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 p-10 shadow-2xl shadow-emerald-950/5 h-fit border-emerald-500/10 relative overflow-hidden group">
           {/* Geometric Pattern */}
           <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none -z-10 group-hover:scale-110 transition-transform">
              <Bell size={180} className="text-emerald-950" />
           </div>
           
           <CardHeader className="p-0 mb-8">
              <CardTitle className="text-2xl font-black text-emerald-950">Preferences</CardTitle>
              <CardDescription className="text-gray-500 font-medium pt-1">Configure your alert frequency</CardDescription>
           </CardHeader>
           <CardContent className="p-0 space-y-8">
              {[
                 { label: 'Investment Alerts', val: true, icon: <ShieldCheck size={20} className="text-emerald-500" /> },
                 { label: 'Shariah Updates', val: true, icon: <ShieldCheck size={20} className="text-emerald-500" /> },
                 { label: 'Market Volatility', val: false, icon: <AlertCircle size={20} className="text-gray-300" /> },
                 { label: 'Security & Auth', val: true, icon: <Lock size={20} className="text-emerald-500" /> },
              ].map((p, i) => (
                 <div key={i} className="flex items-center justify-between group/item cursor-pointer">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-2xl bg-white border border-emerald-500/10 flex items-center justify-center p-2 group-hover/item:bg-emerald-50 group-hover/item:scale-110 transition-all shadow-sm shadow-emerald-500/5">
                          {p.icon}
                       </div>
                       <p className="text-sm font-black text-emerald-950 group-hover/item:text-emerald-600 transition-colors">{p.label}</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full relative transition-all shadow-sm ${p.val ? "bg-emerald-500" : "bg-slate-200"}`}>
                       <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all shadow-md ${p.val ? "left-6" : "left-1"}`} />
                    </div>
                 </div>
              ))}
              
              <div className="mt-12 p-10 rounded-[2.5rem] bg-emerald-950 text-white shadow-2xl relative overflow-hidden group/cta">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover/cta:scale-110 transition-transform">
                    <Zap size={80} className="text-emerald-500" />
                 </div>
                 <h4 className="text-xl font-black text-white mb-2 leading-tight relative z-10">Push Alerts</h4>
                 <p className="text-emerald-200/60 text-xs font-medium mb-6 relative z-10">Never miss a critical NAV movement or audit update.</p>
                 <Button className="w-full bg-[#D4AF37] hover:bg-[#F1C40F] text-black font-black text-[11px] uppercase tracking-widest h-12 rounded-xl relative z-10 active:scale-95 transition-all shadow-xl shadow-amber-500/20">
                    Enable Web Push
                 </Button>
              </div>
           </CardContent>
        </Card>

        <Card className="lg:col-span-2 shadow-2xl shadow-emerald-950/5 pb-10 border-emerald-500/5 overflow-hidden">
           <CardHeader className="p-10 border-b border-emerald-500/5 bg-white/50 dark:bg-black/20 backdrop-blur-md">
              <div className="flex justify-between items-center">
                 <CardTitle className="text-2xl font-black text-emerald-950">Recent Alerts</CardTitle>
                 <Badge variant="default" className="text-[10px] font-black uppercase tracking-widest px-4 py-1.5 border-emerald-500/10">3 Unread Updates</Badge>
              </div>
           </CardHeader>
           <div className="divide-y divide-emerald-500/5">
              {notifications.map((n, i) => (
                 <div key={i} className={`p-10 group cursor-pointer transition-all ${n.unread ? "bg-emerald-50/20 ring-inset ring-l-4 ring-emerald-500" : "hover:bg-slate-50 opacity-60 hover:opacity-100"}`}>
                    <div className="flex gap-8 items-start relative">
                       <div className="w-16 h-16 rounded-[2rem] bg-white border border-emerald-500/10 flex items-center justify-center p-4 shadow-sm shadow-emerald-500/5 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
                          {n.icon}
                       </div>
                       <div className="flex-1">
                          <div className="flex justify-between items-center mb-2">
                             <h4 className={`text-lg font-black transition-colors ${n.unread ? "text-emerald-950" : "text-gray-700"} group-hover:text-emerald-700`}>{n.title}</h4>
                             <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">{n.time}</p>
                          </div>
                          <p className={`text-sm font-medium leading-relaxed mb-6 max-w-2xl ${n.unread ? "text-gray-600" : "text-gray-500"}`}>{n.desc}</p>
                          <div className="flex gap-3">
                             <Button variant="outline" size="sm" className="h-10 rounded-xl px-5 border-emerald-500/10 text-[10px] font-black uppercase tracking-widest active:scale-95 transition-transform bg-white">View Details</Button>
                             {n.type === 'alert' && <Button size="sm" className="h-10 rounded-xl px-5 bg-[#D4AF37] hover:bg-emerald-700 text-black font-black text-[10px] uppercase tracking-widest active:scale-95 shadow-lg shadow-amber-500/10">Action Required</Button>}
                          </div>
                       </div>
                       {n.unread && <div className="absolute top-0 -right-2 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white shadow-xl animate-bounce" />}
                       <ChevronRight size={20} className="text-gray-200 mt-2 group-hover:text-emerald-300 group-hover:translate-x-2 transition-all" />
                    </div>
                 </div>
              ))}
           </div>
           
           <div className="p-10 border-t border-emerald-500/5 bg-slate-50/50 flex flex-col items-center justify-center">
              <Button variant="link" className="text-emerald-600 font-black text-sm uppercase tracking-widest group">
                 View Historical logs <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
           </div>
        </Card>
      </div>
    </div>
  );
}
