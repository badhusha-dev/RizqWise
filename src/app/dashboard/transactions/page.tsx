'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  Filter, 
  Download, 
  CheckCircle2, 
  Clock, 
  ExternalLink,
  Plus,
  ArrowRight,
  ShieldCheck,
  Leaf
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

const transactions = [
  { id: 'TX-9421', name: 'Investment: Al-Bahr Fund', type: 'investment', amount: 4500, date: 'Mar 26, 2024', status: 'completed', method: 'Samba Bank API' },
  { id: 'TX-9420', name: 'Zakat Payment (Q1)', type: 'zakat', amount: 840, date: 'Mar 24, 2024', status: 'completed', method: 'Internal Wallet' },
  { id: 'TX-9419', name: 'Dividend Payout', type: 'dividend', amount: 124.50, date: 'Mar 22, 2024', status: 'completed', method: 'Automatic Credit' },
  { id: 'TX-9418', name: 'Withdrawal: Bank Transfer', type: 'withdrawal', amount: 2000, date: 'Mar 20, 2024', status: 'processing', method: 'SWIFT Transfer' },
  { id: 'TX-9417', name: 'Investment: Pioneer Gold ETF', type: 'investment', amount: 1500, date: 'Mar 18, 2024', status: 'completed', method: 'Samba Bank API' },
  { id: 'TX-9416', name: 'Subscription: Premium Plan', type: 'fee', amount: 49.99, date: 'Mar 15, 2024', status: 'completed', method: 'Credit Card' },
  { id: 'TX-9415', name: 'Purification: Voluntary Sadaqah', type: 'purification', amount: 15.20, date: 'Mar 12, 2024', status: 'completed', method: 'Internal Wallet' },
];

export default function TransactionsPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="flex flex-col gap-4">
           <h1 className="text-5xl font-extrabold text-emerald-950 dark:text-emerald-50 mb-2 leading-tight">Transactions History</h1>
           <p className="text-gray-500 font-medium max-w-xl text-lg leading-relaxed">A complete record of your Shariah-compliant wealth movements and audits.</p>
        </div>
        <div className="flex gap-4">
           <Button variant="outline" className="h-14 px-8 rounded-2xl bg-white border-emerald-500/10 font-black shadow-none active:scale-95 transition-transform">
              <Download className="w-5 h-5 mr-3" /> Export Statement
           </Button>
           <Button className="h-14 px-8 rounded-2xl bg-[#0F9D58] hover:bg-emerald-700 text-white font-black shadow-xl shadow-emerald-500/20 active:scale-95 transition-transform group">
              <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-500" /> New Payment
           </Button>
        </div>
      </div>

      <Card className="shadow-2xl shadow-emerald-950/5 border-emerald-500/5 overflow-hidden">
         <CardHeader className="p-10 border-b border-emerald-500/5 flex flex-col md:flex-row md:items-center justify-between gap-8 bg-white dark:bg-black/20">
            <div className="flex flex-wrap gap-3">
               {['All Time', 'This Month', 'Last quarter', 'Financial Year'].map((t) => (
                 <button key={t} className={`px-6 py-2.5 text-[10px] font-black rounded-xl transition-all border border-transparent uppercase tracking-widest ${t === 'This Month' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-gray-400 hover:text-emerald-500 hover:bg-emerald-50'}`}>
                    {t}
                 </button>
               ))}
            </div>
            
            <div className="flex gap-4 items-center">
               <div className="relative group min-w-[300px]">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search by ID or description..." 
                    className="h-12 w-full pl-12 pr-6 rounded-2xl bg-slate-50/50 border border-emerald-500/10 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/30 transition-all text-sm font-medium shadow-inner"
                  />
               </div>
               <Button variant="outline" size="icon" className="h-12 w-12 rounded-2xl border-emerald-500/10 bg-white group shadow-sm active:scale-95 transition-transform">
                  <Filter className="w-5 h-5 text-gray-500 group-hover:text-emerald-600 transition-colors" />
               </Button>
            </div>
         </CardHeader>
         <CardContent className="p-0">
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                     <tr className="bg-slate-50/50 border-b border-slate-100">
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest">Transaction / Audit ID</th>
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest text-center">Type</th>
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest">Description</th>
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest">Method</th>
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest">Status</th>
                        <th className="px-10 py-6 text-[11px] font-black text-emerald-900 uppercase tracking-widest text-right">Amount</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-500/5">
                     {transactions.map((tx, i) => (
                        <tr key={i} className="group hover:bg-emerald-50 transition-all cursor-default">
                           <td className="px-10 py-8">
                              <p className="text-sm font-black text-emerald-950 group-hover:text-emerald-600 transition-colors mb-1 leading-none">{tx.id}</p>
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Date: {tx.date}</p>
                           </td>
                           <td className="px-10 py-8 text-center">
                              <div className={`w-12 h-12 mx-auto rounded-2xl flex items-center justify-center p-3 transition-transform group-hover:scale-110 shadow-sm ${
                                 tx.type === 'dividend' || tx.type === 'investment' ? 'bg-emerald-50 text-emerald-600 border border-emerald-500/10' : 
                                 tx.type === 'withdrawal' || tx.type === 'fee' ? 'bg-orange-50 text-orange-600 border border-orange-500/10' :
                                 'bg-slate-50 text-slate-600 border border-slate-200'
                              }`}>
                                 {tx.type === 'investment' && <ArrowUpRight size={20} />}
                                 {tx.type === 'dividend' && <CheckCircle2 size={20} />}
                                 {tx.type === 'withdrawal' && <ArrowDownLeft size={20} />}
                                 {tx.type === 'zakat' && <ShieldCheck size={20} />}
                                 {tx.type === 'purification' && <Leaf size={20} />}
                                 {tx.type === 'fee' && <ExternalLink size={20} />}
                              </div>
                           </td>
                           <td className="px-10 py-8">
                              <p className="text-sm font-bold text-emerald-950 leading-tight mb-1">{tx.name}</p>
                              <Badge variant="halal" className="text-[9px] uppercase font-black px-2 py-0.5 border-none shadow-sm shadow-emerald-500/5">{tx.type} AUDITED</Badge>
                           </td>
                           <td className="px-10 py-8 text-sm font-bold text-gray-500">{tx.method}</td>
                           <td className="px-10 py-8">
                              <div className="flex items-center gap-2">
                                 {tx.status === 'completed' ? (
                                    <CheckCircle2 size={16} className="text-emerald-500" />
                                 ) : (
                                    <Clock size={16} className="text-amber-500 animate-spin" />
                                 )}
                                 <span className={`text-[11px] font-black uppercase tracking-widest ${tx.status === 'completed' ? 'text-emerald-600' : 'text-amber-600'}`}>
                                    {tx.status}
                                 </span>
                              </div>
                           </td>
                           <td className="px-10 py-8 text-right">
                              <div className={`text-lg font-black ${tx.type === 'dividend' || tx.type === 'investment' ? 'text-emerald-600' : 'text-emerald-950'}`}>
                                 {tx.type === 'withdrawal' || tx.type === 'fee' || tx.type === 'zakat' ? '-' : '+'}{formatCurrency(tx.amount)}
                              </div>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
         <Card className="bg-[#0F9D58] border-none shadow-2xl shadow-emerald-600/20 p-8 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
               <Download size={140} className="text-white" />
            </div>
            <h4 className="text-xl font-black text-white mb-2 leading-tight relative z-10">Fiscal Year Summary</h4>
            <p className="text-emerald-100 text-xs font-medium mb-8 leading-relaxed relative z-10">Download a consolidated Shariah compliance report for your annual tax filings.</p>
            <Button variant="ghost" className="bg-white/10 hover:bg-white text-white hover:text-emerald-950 border border-white/20 px-8 h-12 rounded-xl text-xs font-black uppercase tracking-widest transition-all relative z-10">
               Generate PDF
            </Button>
         </Card>

         <Card className="bg-slate-100 border-none p-8 flex flex-col justify-center items-center text-center group">
            <ArrowRight size={40} className="text-emerald-500 mb-4 group-hover:translate-x-2 transition-transform" />
            <h4 className="text-xl font-black text-emerald-900 mb-2 leading-tight">Missing something?</h4>
            <p className="text-gray-500 text-xs font-medium mb-6 leading-relaxed max-w-[200px]">If you don't see one of your transfers, it may still be in reconciliation.</p>
            <Button variant="link" className="text-emerald-600 font-black text-xs uppercase tracking-widest p-0">Contact Support</Button>
         </Card>

         <Card className="bg-white border-2 border-dashed border-emerald-500/10 p-8 flex flex-col justify-center items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer shadow-none hover:shadow-xl hover:shadow-emerald-900/5">
            <div className="w-16 h-16 rounded-[2rem] bg-emerald-50 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
               <Plus className="text-emerald-600 w-8 h-8" />
            </div>
            <h4 className="text-lg font-black text-emerald-950 mb-1 leading-tight">Recurring Investment</h4>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Automation setup</p>
         </Card>
      </div>
    </div>
  );
}
