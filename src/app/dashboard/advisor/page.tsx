'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  MessageSquareText, 
  Send, 
  Gem, 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  AlertCircle, 
  Globe, 
  ChevronRight,
  ArrowUpRight,
  User,
  Zap,
  Leaf
} from 'lucide-react';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const defaultMessages = [
  { sender: 'bot', text: 'Salam Ahmed! I am your AI Shariah Wealth Advisor. How can I help you sustain your wealth wisely today?', time: '10:00 AM' },
];

const suggestions = [
  "Where should I invest 10,000 AED?",
  "Is the AI-Tech fund halal?",
  "Calculate my Zakat for Q2",
  "Explain Sukuk indices",
  "How to purify interest income?"
];

export default function AdvisorPage() {
  const [messages, setMessages] = useState(defaultMessages);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text = input) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { sender: 'user', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setInput('');
    
    // Simple bot response simulation
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: "That's a great question. Based on our latest Shariah screening, most tech indices are compliant. However, the 'Alpha Global Tech' fund has a debt-to-equity ratio above 30%. I recommend 'Al-Bahr Dividend Growth' instead, which has a 98% Halal score.", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    }, 1000);
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex gap-8 animate-in fade-in slide-in-from-bottom-5">
      <div className="flex-1 flex flex-col items-stretch h-full">
         <Card className="flex-grow flex flex-col border-emerald-500/10 shadow-2xl shadow-emerald-950/5 relative overflow-hidden h-full rounded-[2.5rem]">
            {/* Islamic Pattern bg layer */}
            <div className="absolute inset-0 p-40 opacity-[0.01] pointer-events-none -z-10">
               <div className="w-full h-full bg-[radial-gradient(circle_at_25px_25px,#0F9D58_2%,transparent_0)] bg-[size:100px_100px] animate-pulse" />
            </div>

            <CardHeader className="p-8 border-b border-emerald-500/10 flex-row items-center justify-between bg-white dark:bg-black/20 backdrop-blur-md">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-emerald-100 rounded-[2rem] flex items-center justify-center p-4 border border-emerald-500/10 shadow-lg shadow-emerald-500/10 group group-hover:bg-emerald-500 transition-colors duration-500">
                     <Gem size={32} className="text-emerald-600 group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div>
                     <div className="flex items-center gap-3 mb-1">
                        <CardTitle className="text-2xl font-black text-emerald-950 leading-none">RizqWise AI</CardTitle>
                        <Badge variant="halal" className="text-[10px] uppercase font-black px-3 py-1 bg-emerald-50 text-emerald-700 animate-pulse border-none shadow-sm cursor-default">
                           Certified Bot
                        </Badge>
                     </div>
                     <p className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Online • Ready to give Shariah insights
                     </p>
                  </div>
               </div>
               <div className="hidden lg:flex flex-col items-end gap-1 px-8 py-3 bg-emerald-50 rounded-2xl border border-emerald-500/10 dark:bg-emerald-950/20">
                  <p className="text-[10px] font-black text-emerald-800 dark:text-emerald-100 uppercase tracking-widest leading-none mb-1 opacity-60">Accuracy Level</p>
                  <div className="flex items-center gap-2">
                     <ShieldCheck className="w-4 h-4 text-emerald-600" />
                     <p className="text-sm font-black text-emerald-950 dark:text-emerald-50">99.2% Shariah Cert.</p>
                  </div>
               </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-12 space-y-8 h-[calc(100vh-25rem)] custom-scrollbar">
               <AnimatePresence>
                 {messages.map((msg, i) => (
                    <motion.div 
                       key={i} 
                       initial={{ opacity: 0, x: msg.sender === 'bot' ? -20 : 20, y: 10 }}
                       animate={{ opacity: 1, x: 0, y: 0 }}
                       transition={{ duration: 0.4, ease: "easeOut" }}
                       className={`flex ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}
                    >
                       <div className={`max-w-[70%] flex flex-col gap-2 ${msg.sender === 'bot' ? 'items-start' : 'items-end'}`}>
                          <div className={`p-8 rounded-[2rem] text-sm leading-relaxed font-medium shadow-xl ${
                             msg.sender === 'bot' 
                               ? 'bg-white border border-emerald-500/10 text-emerald-950 shadow-emerald-500/5' 
                               : 'bg-emerald-600 text-white shadow-emerald-600/10'
                          }`}>
                             {msg.text}
                          </div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">{msg.time}</p>
                       </div>
                    </motion.div>
                 ))}
               </AnimatePresence>
               <div ref={chatEndRef} />
            </CardContent>
            
            <div className="p-8 border-t border-emerald-500/10 bg-white/50 dark:bg-black/40 backdrop-blur-md relative overflow-hidden">
               <div className="flex flex-wrap gap-2 mb-8">
                  {suggestions.map((item) => (
                    <button 
                       key={item} 
                       onClick={() => handleSend(item)}
                       className="px-6 py-2.5 bg-emerald-50 border border-emerald-500/5 hover:bg-emerald-100 hover:border-emerald-500/20 text-emerald-700 font-bold text-xs rounded-2xl active:scale-95 transition-all shadow-sm"
                    >
                       {item}
                    </button>
                  ))}
               </div>
               
               <div className="flex gap-4 p-2 bg-slate-50 border border-emerald-500/10 rounded-[2rem] shadow-inner dark:bg-black/20">
                  <input 
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                     type="text" 
                     placeholder="Type your question here... e.g. How to zahid my portfolio?" 
                     className="flex-grow bg-transparent border-none focus:outline-none px-6 text-sm font-medium"
                  />
                  <Button 
                     onClick={() => handleSend()}
                     className="h-16 w-32 rounded-2xl bg-[#0F9D58] hover:bg-emerald-700 text-white font-black flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all text-sm uppercase tracking-widest pl-8 pr-6"
                  >
                     ASK <Send size={20} className="hover:translate-x-1 transition-transform" />
                  </Button>
               </div>
               
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-30 animate-pulse" />
            </div>
         </Card>
      </div>

      <div className="w-[350px] shrink-0 hidden xl:flex flex-col gap-6">
         <Card className="p-8 border-emerald-500/10 shadow-xl shadow-emerald-950/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
               <Sparkles size={100} className="text-emerald-500" />
            </div>
            <CardHeader className="p-0 mb-6">
               <CardTitle className="text-xl font-black text-emerald-950">Active Insights</CardTitle>
               <CardDescription>Generated specifically for your portfolio</CardDescription>
            </CardHeader>
            <CardContent className="p-0 space-y-6">
               {[
                  { title: 'Rebalancing Alert', desc: 'Global Sukuk is underexposed. Recommending +15% allocation.', type: 'rebalance', icon: <TrendingUp size={20} className="text-emerald-600" /> },
                  { title: 'Shariah Update', desc: "Gold Index has renewed Shariah certification for 2024.", type: 'shariah', icon: <ShieldCheck size={20} className="text-[#D4AF37]" /> },
                  { title: 'Goal Milestone', desc: 'You are 78% of the way to your Hajj Savings goal.', type: 'goal', icon: <Zap size={20} className="text-blue-500" /> },
               ].map((item, i) => (
                  <div key={i} className="p-6 rounded-[2rem] bg-emerald-50 hover:bg-emerald-100 transition-all cursor-pointer group/item border border-emerald-500/5">
                     <div className="flex gap-4 items-start mb-3">
                        <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-md p-2 group-hover/item:scale-110 transition-all">
                           {item.icon}
                        </div>
                        <div>
                           <h5 className="text-sm font-black text-emerald-950 leading-tight mb-1">{item.title}</h5>
                           <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Priority: High</p>
                        </div>
                     </div>
                     <p className="text-xs font-medium text-gray-600 leading-relaxed mb-4">{item.desc}</p>
                     <Button variant="ghost" size="sm" className="h-8 rounded-xl bg-white text-[10px] font-black px-4 group-hover/item:bg-emerald-500 group-hover/item:text-white transition-all">
                        Take Action <ChevronRight size={14} className="ml-1" />
                     </Button>
                  </div>
               ))}
               
               <div className="p-8 rounded-[2rem] bg-emerald-950 text-white mt-10 shadow-2xl overflow-hidden relative group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                     <Gem size={80} className="text-emerald-500" />
                  </div>
                  <h4 className="text-lg font-black text-white mb-4 leading-tight relative z-10">Premium AI Support</h4>
                  <p className="text-emerald-200/60 text-xs font-medium leading-relaxed mb-6 block relative z-10">
                     Access specialized Shariah consultants for deep-dive portfolio audits.
                  </p>
                  <Button className="w-full h-12 bg-[#D4AF37] hover:bg-[#F1C40F] text-black font-black rounded-xl text-xs uppercase tracking-widest shadow-xl relative z-10 active:scale-95 transition-all">
                     Join Premium
                  </Button>
               </div>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
