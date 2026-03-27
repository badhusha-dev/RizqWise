'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Gem, 
  Lock, 
  Zap, 
  Leaf,
  Settings,
  MoreVertical,
  ChevronDown
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { id: 1, title: 'Investment Amount', desc: 'Define your principal' },
  { id: 2, title: 'Estimated Units', desc: 'Breakdown and fees' },
  { id: 3, title: 'Final Confirmation', desc: 'Shariah contract' },
];

export default function InvestPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [amount, setAmount] = useState('1000');
  const [currency, setCurrency] = useState('AED');

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-5">
      <div className="text-center space-y-4">
         <h1 className="text-5xl font-extrabold text-emerald-950 dark:text-emerald-50 mb-2 leading-tight">Grow Your Assets</h1>
         <p className="text-gray-500 font-medium max-w-xl mx-auto text-lg leading-relaxed">You are investing in the <strong>Al-Bahr Dividend Growth Fund</strong>. Please follow the Shariah-compliant flow below.</p>
      </div>

      <div className="flex justify-between items-center px-10 relative mb-20 group">
         <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 dark:bg-black/20 -translate-y-1/2 -z-10" />
         <div className="absolute top-1/2 left-0 h-1 bg-emerald-500 -translate-y-1/2 -z-10 transition-all duration-500" style={{width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`}} />
         
         {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center gap-4 relative z-10 transition-transform hover:scale-105 active:scale-95 cursor-default">
               <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xs transition-all border-4 ring-8",
                  currentStep >= step.id ? "bg-emerald-600 text-white border-emerald-500 shadow-xl shadow-emerald-500/20 ring-emerald-500/10 scale-125" : "bg-white text-gray-400 border-slate-50 shadow-sm ring-transparent"
               )}>
                  {currentStep > step.id ? <CheckCircle2 size={24} /> : step.id}
               </div>
               <div className="text-center absolute -bottom-16 w-32 translate-y-2 opacity-80">
                  <p className={cn("text-xs font-black uppercase tracking-widest", currentStep >= step.id ? "text-emerald-950" : "text-gray-400")}>{step.title}</p>
                  <p className="text-[10px] font-medium text-gray-500 leading-none mt-1">{step.desc}</p>
               </div>
            </div>
         ))}
      </div>

      <Card className="shadow-2xl shadow-emerald-950/5 border-emerald-500/10 overflow-hidden relative group">
         {/* Islamic Geometric decoration */}
         <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
            <Gem size={300} className="text-emerald-950" />
         </div>
         
         <CardContent className="p-16 relative z-10">
            <AnimatePresence mode="wait">
               {currentStep === 1 && (
                  <motion.div 
                     key="step1" 
                     initial={{ opacity: 0, x: -20 }} 
                     animate={{ opacity: 1, x: 0 }} 
                     exit={{ opacity: 0, x: 20 }}
                     className="space-y-12"
                  >
                     <div className="space-y-6">
                        <label className="text-[10px] font-black text-emerald-900 uppercase tracking-widest pl-2 mb-2 block leading-none opacity-60">Investment Principal</label>
                        <div className="flex gap-4">
                           <div className="relative flex-grow group">
                              <span className="absolute left-10 top-1/2 -translate-y-1/2 text-4xl font-black text-emerald-950/20 group-focus-within:text-emerald-500 transition-colors">AED</span>
                              <input 
                                 type="text" 
                                 value={amount}
                                 onChange={(e) => setAmount(e.target.value)}
                                 className="h-24 w-full pl-32 pr-10 rounded-[2.5rem] bg-emerald-50/50 border border-emerald-500/10 text-5xl font-black text-emerald-950 focus:outline-none focus:ring-8 focus:ring-emerald-500/5 focus:bg-white focus:border-emerald-500/30 transition-all font-mono shadow-inner shadow-emerald-500/5"
                              />
                           </div>
                           <div className="w-48 bg-white border border-emerald-500/10 rounded-[2.5rem] p-4 flex flex-col justify-center items-center shadow-lg shadow-emerald-900/5 transition-all hover:bg-emerald-50 cursor-pointer group/curr active:scale-[0.98]">
                              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-none">Currency</p>
                              <div className="flex items-center gap-2 group-hover/curr:scale-110 transition-transform">
                                 <p className="text-2xl font-black text-emerald-950">AED</p>
                                 <ChevronDown size={20} className="text-gray-300 group-hover/curr:text-emerald-600 transition-colors" />
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[100, 500, 1000, 5000].map((val) => (
                           <button 
                              key={val} 
                              onClick={() => setAmount(val.toString())}
                              className={cn(
                                 "py-6 rounded-[2rem] font-black text-sm uppercase tracking-widest transition-all shadow-sm active:scale-95",
                                 amount === val.toString() ? "bg-emerald-600 text-white shadow-xl shadow-emerald-500/20" : "bg-white border border-emerald-500/10 text-emerald-950 hover:bg-emerald-50"
                              )}
                           >
                              +{val} {currency}
                           </button>
                        ))}
                     </div>
                  </motion.div>
               )}

               {currentStep === 2 && (
                  <motion.div 
                     key="step2" 
                     initial={{ opacity: 0, x: -20 }} 
                     animate={{ opacity: 1, x: 0 }} 
                     exit={{ opacity: 0, x: 20 }}
                     className="space-y-10"
                  >
                     <div className="p-10 rounded-[3rem] bg-emerald-50 border border-emerald-500/10 shadow-inner group/details">
                        <div className="flex justify-between items-center mb-10 pb-10 border-b border-emerald-500/10">
                           <div>
                              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Estimated Units</p>
                              <p className="text-4xl font-black text-emerald-950">{(parseFloat(amount) / 1.42).toFixed(2)} Units</p>
                           </div>
                           <div className="text-right">
                              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Current NAV</p>
                              <p className="text-2xl font-black text-emerald-600">AED 1.42</p>
                           </div>
                        </div>
                        
                        <div className="space-y-6">
                           <div className="flex justify-between items-center p-4 rounded-2xl group-hover/details:bg-white transition-all">
                              <p className="text-sm font-bold text-gray-500">Service Fee (Ajarah)</p>
                              <p className="text-sm font-black text-emerald-950">AED 2.50</p>
                           </div>
                           <div className="flex justify-between items-center p-4 rounded-2xl group-hover/details:bg-white transition-all">
                              <p className="text-sm font-bold text-gray-500 opacity-60">Audit Contribution</p>
                              <p className="text-sm font-black text-emerald-950">AED 0.00 (Promo)</p>
                           </div>
                           <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-xl shadow-emerald-950/5 ring-1 ring-emerald-500/5">
                              <p className="text-sm font-black text-emerald-950 uppercase tracking-widest">Total Transaction Value</p>
                              <p className="text-2xl font-black text-emerald-600">AED {parseFloat(amount).toFixed(2)}</p>
                           </div>
                        </div>
                     </div>
                     
                     <div className="flex items-center gap-4 px-8 py-6 rounded-[2rem] bg-amber-50 border border-[#D4AF37]/20 relative group/insight animate-pulse hover:animate-none">
                        <div className="p-3 bg-white rounded-2xl shadow-md transition-transform group-hover/insight:scale-110">
                           <ShieldCheck className="text-[#D4AF37] w-8 h-8" />
                        </div>
                        <p className="text-xs font-bold text-amber-900 leading-relaxed max-w-lg">
                           Historical Performance: This fund has grown by <strong>15%</strong> over the last year. Past performance does not guarantee future results.
                        </p>
                     </div>
                  </motion.div>
               )}

               {currentStep === 3 && (
                  <motion.div 
                     key="step3" 
                     initial={{ opacity: 0, x: -20 }} 
                     animate={{ opacity: 1, x: 0 }} 
                     exit={{ opacity: 0, x: 20 }}
                     className="text-center space-y-12 py-10"
                  >
                     <div className="w-32 h-32 bg-emerald-100 rounded-[3rem] mx-auto flex items-center justify-center shadow-2xl shadow-emerald-600/20 relative group/confirm">
                        <CheckCircle2 size={64} className="text-emerald-600 group-hover/confirm:scale-125 transition-transform duration-700" />
                        {/* Orbiting particles */}
                        <div className="absolute inset-0 border-2 border-dashed border-emerald-300 rounded-full animate-[spin_10s_linear_infinite] opacity-30" />
                     </div>
                     
                     <div className="space-y-4">
                        <h3 className="text-4xl font-black text-emerald-950 leading-tight">Proceed with Murabaha?</h3>
                        <p className="text-gray-500 font-medium max-w-sm mx-auto text-lg leading-relaxed">By clicking confirm, you agree to the Shariah terms of Al-Bahr investment vehicle.</p>
                     </div>

                     <div className="p-8 rounded-[2.5rem] bg-emerald-50 border border-emerald-500/10 text-left relative overflow-hidden group/audit">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover/audit:scale-110 transition-transform">
                           <ShieldCheck size={100} className="text-emerald-950" />
                        </div>
                        <div className="flex items-center gap-3 mb-3">
                           <Lock className="text-emerald-600 w-5 h-5" />
                           <p className="text-[10px] font-black text-emerald-900 uppercase tracking-widest leading-none opacity-60">Security Audit Passed</p>
                        </div>
                        <p className="text-xs font-bold text-emerald-950 leading-relaxed max-w-xs relative z-10">
                           Transaction ID: <span className="text-emerald-600">AUDIT-5421-XB-RL</span><br />
                           This transaction will be instantly verified by our digital nodes.
                        </p>
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
         </CardContent>

         <CardFooter className="p-12 bg-slate-50 border-t border-emerald-500/5 flex justify-between gap-6 relative z-10">
            <Button 
               variant="outline" 
               onClick={prevStep}
               disabled={currentStep === 1}
               className="h-16 px-10 rounded-2xl bg-white border-emerald-500/10 font-bold text-gray-500 hover:text-emerald-950 active:scale-95 transition-all shadow-none"
            >
               <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
            
            <Button 
               onClick={nextStep}
               className="h-16 flex-grow rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xl shadow-2xl shadow-emerald-600/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-all group"
            >
               {currentStep === 3 ? "Confirm & Finalize" : "Proceed to Breakdown"} 
               <ArrowRight className="group-hover:translate-x-3 transition-transform duration-500" size={24} />
            </Button>
         </CardFooter>
      </Card>
      
      <div className="flex justify-center items-center gap-10 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all py-10">
         <Gem size={24} className="text-emerald-950" />
         <ShieldCheck size={24} className="text-emerald-950" />
         <Lock size={24} className="text-emerald-950" />
         <p className="text-[10px] font-black text-emerald-950 uppercase tracking-[0.3em]">Institutional Grade Execution</p>
      </div>
    </div>
  );
}
