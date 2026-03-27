'use client';

import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';
import { motion } from 'framer-motion';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex bg-slate-50/50 min-h-screen dark:bg-[#050505]">
      {/* Sidebar background decorative element */}
      <div className="fixed top-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden overflow-y-auto custom-scrollbar relative">
        {/* Subtle Islamic background pattern overlay */}
        <div className="absolute inset-0 p-20 opacity-[0.02] pointer-events-none animate-pulse -z-10">
           {/* Placeholder for SVG pattern - in a real app this would be a tiled SVG */}
           <div className="w-full h-full bg-[radial-gradient(circle_at_25px_25px,#0F9D58_2%,transparent_0)] bg-[size:100px_100px]" />
        </div>
        
        <Navbar />
        <main className="p-10 flex-grow relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
