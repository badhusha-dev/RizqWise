'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  TrendingUp, 
  PieChart, 
  Wallet, 
  Menu, 
  X, 
  ChevronRight, 
  ArrowRight,
  Gem,
  BarChart4,
  Lock,
  Globe,
  Leaf,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import Link from 'next/link';

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-emerald-950 selection:bg-emerald-500 selection:text-white font-sans transition-colors duration-500">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-4 ${
          isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-emerald-500/10 shadow-lg shadow-emerald-900/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer transition-transform hover:scale-105 active:scale-95">
            <div className="w-12 h-12 bg-gradient-to-tr from-[#0F9D58] to-[#0D8A4C] rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-500/30 transition-all group-hover:rotate-12">
              <Gem className="text-white w-7 h-7" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-emerald-950 leading-none">
                RizqWise
              </span>
              <span className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest leading-none mt-1">
                Halal Wealth
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10 text-sm font-black uppercase tracking-widest text-emerald-900/60">
            {['Services', 'Ethical Investing', 'Wealth Plans', 'About'].map((item) => (
              <Link key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-emerald-500 transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
              </Link>
            ))}
            <Link href="/dashboard">
              <button className="bg-emerald-600 text-white px-8 py-3.5 rounded-2xl hover:bg-emerald-700 hover:shadow-2xl hover:shadow-emerald-500/30 transition-all font-black text-xs uppercase tracking-widest active:scale-95 shadow-xl shadow-emerald-500/10">
                Go to Dashboard
              </button>
            </Link>
          </div>

          <button className="md:hidden text-emerald-950 bg-emerald-50 p-3 rounded-xl border border-emerald-500/10 active:scale-90" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white p-12 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="flex items-center gap-3">
                <Gem className="text-emerald-600 w-10 h-10" />
                <span className="text-3xl font-black text-emerald-950">RizqWise</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="bg-emerald-50 p-4 rounded-full text-emerald-950"><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-10 text-3xl font-black uppercase tracking-tighter text-emerald-950">
              {['Services', 'Ethical Investing', 'Wealth Plans', 'About'].map((item) => (
                <Link key={item} href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-500 transition-colors">{item}</Link>
              ))}
            </div>
            <div className="mt-auto space-y-4">
              <Link href="/dashboard">
                <button className="w-full bg-emerald-600 text-white py-6 rounded-[2rem] text-xl font-black shadow-2xl shadow-emerald-500/20 active:scale-95 transition-all">
                  Access Dashboard
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-48 pb-32 px-6 md:px-12 overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[150px] -z-10 animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-[700px] h-[700px] bg-amber-500/5 rounded-full blur-[180px] -z-10"></div>
          
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white border border-emerald-500/10 text-xs font-black uppercase tracking-widest text-[#D4AF37] mb-12 shadow-xl shadow-emerald-900/5"
            >
              <ShieldCheck size={16} />
              <span>AAOIFI Shariah Compliant Certified</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-7xl md:text-9xl font-black leading-none mb-10 tracking-tight text-emerald-950"
            >
              Grow Wealth, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F9D58] via-[#0BA65A] to-[#D4AF37] relative">
                Wisely Sustained.
                <div className="absolute -bottom-4 left-0 w-full h-2 bg-emerald-500/10 rounded-full blur-xl" />
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-xl text-gray-500 font-medium mb-16 max-w-3xl leading-relaxed"
            >
                Experience the intersection of modern fintech intelligence and Shariah principles. 
                RizqWise provides sophisticated, ethical wealth management tools designed for the conscious global citizen.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Link href="/dashboard">
                <button className="px-14 py-6 bg-emerald-600 text-white font-black text-lg uppercase tracking-widest rounded-[2rem] hover:bg-emerald-700 hover:scale-105 transition-all shadow-2xl shadow-emerald-500/30 flex items-center justify-center gap-3 group active:scale-95">
                  Start Your Journey <ArrowRight className="group-hover:translate-x-2 transition-transform duration-500" />
                </button>
              </Link>
              <button className="px-14 py-6 bg-white border border-emerald-500/10 text-emerald-950 font-black text-lg uppercase tracking-widest rounded-[2rem] hover:bg-emerald-50 hover:shadow-xl hover:shadow-emerald-900/5 transition-all flex items-center justify-center gap-3 active:scale-95">
                View Global Funds
              </button>
            </motion.div>
            
            {/* Mock Dashboard Preview in Hero */}
            <motion.div 
               initial={{ opacity: 0, y: 60 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 1.2, delay: 0.8 }}
               className="mt-32 w-full max-w-6xl relative group"
            >
               <div className="absolute inset-0 bg-emerald-500/20 blur-[120px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
               <div className="relative z-10 rounded-[4rem] bg-white p-4 shadow-[0_50px_100px_rgba(0,0,0,0.12)] border border-emerald-500/5 backdrop-blur-3xl">
                  <div className="rounded-[3.5rem] overflow-hidden bg-slate-50 border border-slate-200/50 p-10 flex flex-col md:flex-row gap-10">
                     <div className="flex-grow space-y-8">
                        <div className="flex justify-between items-end">
                           <div>
                              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Portfolio Balance</p>
                              <p className="text-4xl font-black text-emerald-950">AED 58,420.50</p>
                           </div>
                           <Badge variant="halal" className="px-6 py-2 shadow-xl shadow-emerald-500/10">HALAL CERTIFIED</Badge>
                        </div>
                        <div className="h-40 bg-white rounded-[2.5rem] border border-slate-100 flex items-end gap-3 px-10 py-6 shadow-inner">
                           {Array.from({length: 12}).map((_, i) => (
                              <div key={i} className="flex-1 bg-emerald-500/20 rounded-t-lg transition-all hover:bg-emerald-500 hover:scale-110" style={{height: `${Math.random() * 80 + 20}%`}} />
                           ))}
                        </div>
                     </div>
                     <div className="w-full md:w-80 space-y-6">
                        <div className="p-8 rounded-[2.5rem] bg-emerald-950 text-white relative overflow-hidden group/item cursor-pointer">
                           <Gem size={20} className="text-[#D4AF37] mb-4" />
                           <p className="text-2xl font-black mb-1">92%</p>
                           <p className="text-[10px] font-black text-emerald-300 uppercase tracking-widest mb-6">Ethical Score</p>
                           <div className="w-full h-1 bg-white/10 rounded-full">
                              <div className="w-[92%] h-full bg-[#D4AF37] rounded-full animate-pulse shadow-[0_0_10px_#D4AF37]" />
                           </div>
                        </div>
                        <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-emerald-900/5">
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest leading-none mb-4">Invested in Sukuk</p>
                            <div className="flex items-center gap-4">
                               <Lock className="text-emerald-600" />
                               <p className="text-lg font-black text-emerald-950">AED 12,450</p>
                            </div>
                        </div>
                     </div>
                  </div>
               </div>
            </motion.div>
          </div>
        </section>

        {/* Brand Principles */}
        <section className="py-32 px-6 md:px-12 bg-white relative overflow-hidden">
           <div className="absolute top-0 right-0 p-40 opacity-[0.02] pointer-events-none">
              <ShieldCheck size={400} className="text-emerald-950" />
           </div>
           
           <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                 {[
                    { title: "Ethical Yields", desc: "No interest-based transactions. Only pure, share-based profits.", icon: <Leaf className="text-emerald-600" /> },
                    { title: "Audit Transparency", desc: "Real-time auditing of every fund by our Shariah Council.", icon: <ShieldCheck className="text-[#D4AF37]" /> },
                    { title: "Global Access", desc: "Invest in global Sukuk indices from Saudi to Malaysia.", icon: <Globe className="text-blue-500" /> },
                    { title: "Instant Zakat", desc: "Automated calculation of your obligatory alms per second.", icon: <Gem className="text-[#D4AF37]" /> }
                 ].map((item, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -10 }}
                      className="group"
                    >
                       <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center mb-8 border border-slate-100 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all transform-gpu group-hover:rotate-6">
                          {item.icon}
                       </div>
                       <h3 className="text-2xl font-black text-emerald-950 mb-4 tracking-tight leading-none">{item.title}</h3>
                       <p className="text-sm font-medium text-gray-500 leading-relaxed">{item.desc}</p>
                    </motion.div>
                 ))}
              </div>
           </div>
        </section>
        
        {/* Shariah Compliance Section */}
        <section className="py-32 px-6 md:px-12 bg-emerald-950 text-white relative overflow-hidden group">
           <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none"></div>
           
           <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
              <div className="space-y-10">
                 <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-black uppercase tracking-widest text-emerald-400">
                    <Sparkles size={16} /> Continuous Governance
                 </div>
                 <h2 className="text-5xl md:text-7xl font-black leading-tight">
                    Audited for <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-[#D4AF37]">Total Halal Clarity.</span>
                 </h2>
                 <p className="text-emerald-100/60 text-xl font-medium leading-relaxed max-w-xl">
                    Our funds follow strict AAOIFI standards. Every underlying asset is screened for Shariah compliance by independent scholars and automated AI nodes.
                 </p>
                 <div className="grid grid-cols-2 gap-8">
                    <div>
                       <div className="text-4xl font-black text-white mb-2 leading-none tracking-tight">0.0%</div>
                       <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Haram Exposure</div>
                    </div>
                    <div>
                       <div className="text-4xl font-black text-white mb-2 leading-none tracking-tight">100%</div>
                       <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Asset Backed</div>
                    </div>
                 </div>
              </div>
              
              <div className="relative">
                 <div className="bg-white/5 rounded-[4rem] p-4 border border-white/10 backdrop-blur-3xl shadow-2xl relative z-10">
                    <div className="bg-white rounded-[3.5rem] p-12 text-emerald-950 h-[500px] flex flex-col justify-center gap-8 relative overflow-hidden group/card shadow-[inset_0_-20px_40px_rgba(0,0,0,0.02)]">
                       <ShieldCheck className="w-20 h-20 text-emerald-600 mb-4 animate-bounce" />
                       <h3 className="text-3xl font-black leading-none mb-1">Shariah Index Scan</h3>
                       <div className="space-y-6">
                          <div className="flex gap-4 items-center">
                             <CheckCircle2 className="text-emerald-500" />
                             <p className="text-sm font-bold text-gray-600">Debt ratio below 33% threshold verified.</p>
                          </div>
                          <div className="flex gap-4 items-center">
                             <CheckCircle2 className="text-emerald-500" />
                             <p className="text-sm font-bold text-gray-600">No Riba-based revenue detected (Interest = 0.0%)</p>
                          </div>
                          <div className="flex gap-4 items-center">
                             <CheckCircle2 className="text-emerald-500" />
                             <p className="text-sm font-bold text-gray-600">Prohibited sector exclusion enabled.</p>
                          </div>
                       </div>
                       <div className="mt-6 flex gap-2">
                          <div className="w-16 h-1.5 bg-emerald-500 rounded-full" />
                          <div className="w-16 h-1.5 bg-emerald-500 rounded-full" />
                          <div className="w-16 h-1.5 bg-amber-500 rounded-full animate-pulse shadow-[0_0_8px_#D4AF37]" />
                          <div className="w-16 h-1.5 bg-slate-100 rounded-full" />
                       </div>
                    </div>
                 </div>
                 {/* Decorative floating gem */}
                 <motion.div 
                   animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="absolute -top-10 -right-10 z-20 w-32 h-32 bg-[#D4AF37]/20 rounded-[2rem] backdrop-blur-2xl flex items-center justify-center border border-white/10 shadow-2xl shadow-amber-500/10"
                 >
                    <Gem size={48} className="text-[#D4AF37]" />
                 </motion.div>
              </div>
           </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-32 px-6 md:px-12 bg-white border-t border-emerald-500/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                 <Gem className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-emerald-950 uppercase tracking-tighter">RizqWise</span>
            </div>
            <p className="text-gray-500 font-medium leading-relaxed text-sm mb-10 max-w-xs">
              Pioneering Shariah-compliant digital wealth management for the modern global citizen. Secure, ethical, and transparent.
            </p>
            <div className="flex gap-4">
               {Array.from({length: 4}).map((_, i) => (
                  <div key={i} className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all cursor-pointer shadow-sm">
                     <Globe size={16} />
                  </div>
               ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black text-emerald-900 uppercase tracking-widest mb-10 leading-none">Wealth Platform</h4>
            <ul className="space-y-6 text-gray-500 font-bold text-sm">
              <li><Link href="#" className="hover:text-emerald-600 transition-colors">Digital Sukuk</Link></li>
              <li><Link href="#" className="hover:text-emerald-600 transition-colors">Equity Funds</Link></li>
              <li><Link href="#" className="hover:text-emerald-600 transition-colors">Portfolio Audit</Link></li>
              <li><Link href="#" className="hover:text-emerald-600 transition-colors">Zakat Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-emerald-900 uppercase tracking-widest mb-10 leading-none">Compliance</h4>
            <ul className="space-y-6 text-gray-500 font-bold text-sm">
              <li><Link href="#" className="hover:text-emerald-600 transition-colors">Shariah Council</Link></li>
              <li><Link href="#" className="hover:text-emerald-600 transition-colors">Audit Node Status</Link></li>
              <li><Link href="#" className="hover:text-emerald-600 transition-colors">Regulatory Status</Link></li>
              <li><Link href="#" className="hover:text-emerald-600 transition-colors">Transparency Log</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-emerald-900 uppercase tracking-widest mb-10 leading-none">Stay Enlightened</h4>
            <div className="space-y-6">
               <p className="text-gray-500 text-sm font-medium leading-relaxed">Join 50k+ ethical investors receiving weekly Shariah market insights.</p>
               <div className="relative group">
                  <input 
                    type="email" 
                    placeholder="Enlighten me..." 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-xs font-bold focus:outline-none focus:ring-4 focus:ring-emerald-500/5 focus:bg-white transition-all shadow-inner"
                  />
                  <button className="absolute right-2 top-2 h-10 w-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center hover:bg-emerald-700 transition-all shadow-lg active:scale-95">
                    <ArrowRight size={18} />
                  </button>
               </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-slate-100 flex flex-col md:row justify-between items-center gap-10">
          <div className="text-gray-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-6">
             <span>© 2026 RizqWise Ltd.</span>
             <span className="hidden md:block w-1.5 h-1.5 bg-emerald-100 rounded-full" />
             <Link href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</Link>
             <Link href="#" className="hover:text-emerald-600 transition-colors">Terms of Sustenance</Link>
          </div>
          <div className="flex gap-12 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
             <Gem size={30} className="text-emerald-950" />
             <ShieldCheck size={30} className="text-emerald-950" />
             <Lock size={30} className="text-emerald-950" />
          </div>
        </div>
      </footer>
    </div>
  );
}
