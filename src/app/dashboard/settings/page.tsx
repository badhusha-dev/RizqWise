'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  User, 
  Settings, 
  ShieldCheck, 
  Lock, 
  Globe, 
  Bell, 
  CreditCard,
  History,
  Info,
  ChevronRight,
  ArrowUpRight,
  Gem,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  return (
    <div className="space-y-12 pb-20 animate-in fade-in slide-in-from-bottom-5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div>
          <h1 className="text-5xl font-extrabold text-emerald-950 dark:text-emerald-50 mb-2 leading-tight">Identity & Security</h1>
          <p className="text-gray-500 font-medium max-w-xl text-lg leading-relaxed">Manage your Shariah-compliant profile and institutional security layers.</p>
        </div>
        <div className="flex gap-4">
           <Button className="h-14 px-10 rounded-2xl bg-[#0F9D58] hover:bg-emerald-700 text-white font-black shadow-xl shadow-emerald-500/20 active:scale-95 transition-transform group">
              Update Profile <User className="ml-3 w-5 h-5 group-hover:scale-110 transition-transform" />
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 space-y-2 sticky top-[120px] h-fit">
           {[
              { label: 'Public Profile', icon: <User size={18} />, active: true },
              { label: 'KYC & Verification', icon: <ShieldCheck size={18} />, active: false },
              { label: 'Risk Portfolio', icon: <ArrowUpRight size={18} />, active: false },
              { label: 'Secured Wallets', icon: <Lock size={18} />, active: false },
              { label: 'Linked Accounts', icon: <CreditCard size={18} />, active: false },
              { label: 'Activity Logs', icon: <History size={18} />, active: false },
           ].map((item, i) => (
              <button 
                key={i} 
                className={cn(
                  "w-full flex items-center gap-4 px-6 py-4 rounded-[1.5rem] font-bold text-sm transition-all group", 
                  item.active ? "bg-emerald-600 text-white shadow-xl shadow-emerald-600/30" : "bg-white text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 hover:shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-500/5 border-emerald-500/5"
                )}
              >
                 <div className={cn("p-1.5 rounded-lg border border-emerald-500/10 group-hover:scale-110 transition-transform", 
                   item.active ? "bg-emerald-700 text-white" : "bg-emerald-50 text-emerald-600")}>
                    {item.icon}
                 </div>
                 {item.label}
                 {item.active && <ChevronRight size={16} className="ml-auto" />}
              </button>
           ))}

           <div className="p-8 rounded-[2rem] bg-emerald-950 text-white mt-12 shadow-2xl relative overflow-hidden group/cta">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover/cta:scale-110 transition-transform">
                 <Gem size={80} className="text-emerald-500" />
              </div>
              <h4 className="text-xl font-black text-white mb-2 leading-tight relative z-10">Premium Plan</h4>
              <p className="text-emerald-200/60 text-[10px] font-black uppercase tracking-widest mb-6 relative z-10 leading-none">Status: Active (Tier 3)</p>
              <Button className="w-full bg-[#D4AF37] hover:bg-emerald-400 text-black font-black text-[11px] uppercase tracking-widest h-12 rounded-xl relative z-10 active:scale-95 shadow-xl shadow-amber-500/10">
                 Manage Billing
              </Button>
           </div>
        </aside>

        <section className="lg:col-span-3 space-y-8">
           <Card className="p-10 shadow-2xl shadow-emerald-950/5 border-emerald-500/10 flex flex-col md:flex-row gap-12 items-center md:items-start group relative overflow-hidden overflow-y-auto">
              {/* Photo Upload */}
              <div className="relative group/photo group">
                 <div className="w-32 h-32 rounded-[2.5rem] bg-emerald-50 flex items-center justify-center p-2 border-2 border-emerald-500/10 shadow-xl shadow-emerald-500/10 group-hover/photo:scale-105 transition-all">
                    <img 
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed" 
                      alt="Profile" 
                      className="w-full h-full rounded-[2.2rem] border-2 border-emerald-500/20 group-hover:scale-110 transition-transform"
                    />
                 </div>
                 <div className="absolute -bottom-2 -right-2 bg-emerald-600 text-white p-3 rounded-2xl shadow-xl shadow-emerald-600/30 ring-4 ring-white transition-all hover:bg-emerald-700 hover:scale-110 cursor-pointer group active:scale-[0.9] active:shadow-none">
                    <Plus size={16} className="group-hover:rotate-90 transition-transform duration-500" />
                 </div>
              </div>
              
              <div className="flex-grow space-y-8 h-full flex flex-col justify-center">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2 mb-2 block leading-none">Legal Full Name</label>
                       <Input value="Ahmed Bin Salem Al-Fadel" className="h-14 rounded-2xl bg-slate-50 border-emerald-500/5 font-bold px-6 shadow-inner text-emerald-950" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2 mb-2 block leading-none">Email Address</label>
                       <Input value="ahmed.salem@rizqwise.com" className="h-14 rounded-2xl bg-slate-50 border-emerald-500/5 font-bold px-6 shadow-inner text-emerald-950" />
                    </div>
                 </div>
              </div>
           </Card>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-10 shadow-2xl shadow-emerald-950/5 border-emerald-500/10 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
                    <ShieldCheck size={120} className="text-emerald-950" />
                 </div>
                 <CardHeader className="p-0 mb-8">
                    <div className="flex justify-between items-center mb-2">
                       <CardTitle className="text-2xl font-black text-emerald-950">KYC Status</CardTitle>
                       <Badge variant="halal" className="px-5 py-2 text-[10px] font-black uppercase tracking-widest shadow-emerald-500/10 shadow-lg border-emerald-500/50">LEVEL 3 Verified</Badge>
                    </div>
                    <CardDescription className="text-gray-500 font-medium">Compliance verification for institutional limits</CardDescription>
                 </CardHeader>
                 <CardContent className="p-0 space-y-6 flex-grow">
                    <div className="flex items-center gap-4 bg-emerald-50/50 border border-emerald-500/5 p-6 rounded-3xl transition-all shadow-sm group/item hover:bg-emerald-500 hover:text-white group-hover:shadow-md cursor-help">
                       <CheckCircle2 className="text-emerald-600 group-hover/item:text-white transition-colors" />
                       <div className="flex-grow">
                          <p className="text-xs font-black uppercase tracking-widest leading-none mb-1 opacity-70">Document Audit</p>
                          <p className="text-sm font-bold opacity-full">Passport & Residence Visa Verified</p>
                       </div>
                       <ChevronRight className="w-5 h-5 opacity-30 group-hover/item:opacity-100 group-hover/item:translate-x-2 transition-all" />
                    </div>
                    
                    <div className="flex items-center gap-4 bg-white border border-emerald-500/10 p-6 rounded-3xl relative opacity-60">
                       <CheckCircle2 className="text-emerald-600" />
                       <div>
                          <p className="text-xs font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Enhanced Due Diligence</p>
                          <p className="text-sm font-bold text-gray-500">Source of Wealth Audit Completed</p>
                       </div>
                    </div>
                 </CardContent>
                 <CardFooter className="p-0 mt-8">
                    <Button variant="link" className="text-emerald-600 font-black text-sm uppercase tracking-widest shadow-none p-0 active:scale-95 transition-transform group/link">
                       View Compliance Report <ExternalLink className="ml-2 w-4 h-4 group-hover/link:scale-110 transition-transform" />
                    </Button>
                 </CardFooter>
              </Card>

              <Card className="p-10 shadow-2xl shadow-emerald-950/5 border-emerald-500/10 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
                    <Lock size={120} className="text-emerald-950" />
                 </div>
                 <CardHeader className="p-0 mb-8">
                    <CardTitle className="text-2xl font-black text-emerald-950">Security & 2FA</CardTitle>
                    <CardDescription className="text-gray-500 font-medium pt-1">Advanced account protection layers</CardDescription>
                 </CardHeader>
                 <CardContent className="p-0 space-y-8">
                    <div className="flex items-center justify-between group/item">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center p-3 border border-emerald-500/10 group-hover/item:scale-110 transition-transform">
                             <Lock className="text-emerald-600" />
                          </div>
                          <div>
                             <p className="text-sm font-black text-emerald-950 leading-none mb-1 group-hover/item:text-emerald-600 transition-colors">Double-Layer 2FA</p>
                             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Authenticator + SMS</p>
                          </div>
                       </div>
                       <div className="w-14 h-8 bg-emerald-500 rounded-full relative shadow-inner p-1">
                          <div className="w-6 h-6 bg-white rounded-full ml-auto shadow-md animate-pulse" />
                       </div>
                    </div>
                    
                    <div className="flex items-center justify-between group/item">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center p-3 border border-indigo-500/10 group-hover/item:scale-110 transition-transform">
                             <Globe className="text-indigo-600" />
                          </div>
                          <div>
                             <p className="text-sm font-black text-emerald-950 leading-none mb-1">Global IP Lockdown</p>
                             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Restricted to UAE & KSA</p>
                          </div>
                       </div>
                       <div className="w-14 h-8 bg-slate-200 rounded-full relative shadow-inner p-1">
                          <div className="w-6 h-6 bg-white rounded-full ml-1 shadow-md opacity-60" />
                       </div>
                    </div>
                 </CardContent>
                 <CardFooter className="p-0 mt-8 pt-4 border-t border-emerald-500/5 items-center justify-between">
                    <Button variant="ghost" className="text-emerald-950 font-black text-xs uppercase tracking-widest p-0 opacity-60 hover:opacity-100 transition-opacity">Change Password</Button>
                    <Button variant="link" size="sm" className="text-red-500 font-bold text-xs uppercase tracking-widest p-0">Self-Exclude Account</Button>
                 </CardFooter>
              </Card>
           </div>
           
           <Card className="bg-emerald-950 border-none shadow-2xl shadow-emerald-950/40 relative overflow-hidden group p-12 text-white">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform">
                 <ShieldCheck size={250} className="text-emerald-500" />
              </div>
              <div className="max-w-xl relative z-10 flex flex-col items-start gap-8">
                 <div>
                    <h3 className="text-3xl font-black text-white leading-tight mb-3">Institutional Risk Audit</h3>
                    <p className="text-emerald-200/60 font-medium">Your current risk profile is set to <strong>Moderate Balanced (Halal Tier 2)</strong>. Re-evaluate your profile for access to higher-yield equity funds.</p>
                 </div>
                 <Button className="h-14 px-10 rounded-2xl bg-[#D4AF37] hover:bg-emerald-400 text-black font-black flex items-center justify-center gap-3 shadow-2xl shadow-amber-500/20 active:scale-95 transition-transform group/btn">
                    Start Shariah Risk Survey <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                 </Button>
              </div>
           </Card>
        </section>
      </div>
    </div>
  );
}

// Simple Input shim for demo functionality
function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input 
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
