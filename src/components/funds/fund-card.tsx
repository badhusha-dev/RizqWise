'use client';

import React from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  ShieldCheck, 
  ChevronRight, 
  Info,
  BarChart2,
  Lock,
  Zap,
  Leaf
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  ResponsiveContainer 
} from 'recharts';
import { formatCurrency, formatPercent } from '@/lib/utils';
import Link from 'next/link';

interface FundCardProps {
  id: string;
  name: string;
  type: 'Equity' | 'Sukuk' | 'Gold' | 'Balanced';
  risk: 'Low' | 'Medium' | 'High';
  nav: number;
  return1Y: number;
  data: any[];
  isHalal?: boolean;
}

export function FundCard({ id, name, type, risk, nav, return1Y, data, isHalal = true }: FundCardProps) {
  return (
    <Card className="group overflow-hidden relative hover:shadow-2xl hover:shadow-emerald-900/10 transition-all duration-500 border-white/5 bg-white dark:bg-black/10">
      <CardHeader className="p-6 pb-2">
        <div className="flex justify-between items-start mb-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
             {type === 'Equity' && <TrendingUp className="text-emerald-600 w-6 h-6" />}
             {type === 'Sukuk' && <Lock className="text-emerald-600 w-6 h-6" />}
             {type === 'Gold' && <Zap className="text-[#D4AF37] w-6 h-6" />}
             {type === 'Balanced' && <Leaf className="text-emerald-600 w-6 h-6" />}
          </div>
          {isHalal && (
             <Badge variant="halal" className="text-[9px] uppercase tracking-widest px-3 py-1 font-black shadow-sm">
                Shariah Certified
             </Badge>
          )}
        </div>
        
        <div>
           <Link href={`/dashboard/fund-details/${id}`}>
              <h3 className="text-lg font-black text-emerald-950 group-hover:text-emerald-600 transition-colors mb-1 line-clamp-1">{name}</h3>
           </Link>
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{type} • {risk} Risk</p>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="h-24 w-full px-1">
           <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <Area 
                  type="monotone" 
                  dataKey="v" 
                  stroke={return1Y >= 0 ? "#0F9D58" : "#EF4444"} 
                  strokeWidth={2} 
                  fill={return1Y >= 0 ? "#10B98120" : "#EF444420"} 
                />
              </AreaChart>
           </ResponsiveContainer>
        </div>
        
        <div className="px-6 py-4 flex justify-between items-center bg-slate-50/50 dark:bg-transparent -mt-2 relative z-10">
           <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter mb-0.5">NAV Price</p>
              <p className="text-sm font-black text-emerald-950">{formatCurrency(nav)}</p>
           </div>
           <div className="text-right">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter mb-0.5">1Y Return</p>
              <p className={`text-sm font-black ${return1Y >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                 {return1Y >= 0 ? "+" : ""}{formatPercent(return1Y)}
              </p>
           </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-4 flex gap-3">
         <Link href={`/dashboard/fund-details/${id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full rounded-xl font-bold bg-white active:scale-95 transition-transform hover:border-emerald-500/30">
               Learn More
            </Button>
         </Link>
         <Link href="/dashboard/invest" className="flex-1">
            <Button size="sm" className="w-full bg-[#0F9D58] hover:bg-emerald-700 rounded-xl font-bold shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform">
               Invest
            </Button>
         </Link>
      </CardFooter>
      
      {/* Subtle details overlay on hover */}
      <div className="absolute top-0 right-0 p-4 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">
         <div className="bg-white/80 backdrop-blur rounded-full p-2 shadow-xl cursor-help">
            <Info size={16} className="text-emerald-600" />
         </div>
      </div>
    </Card>
  );
}
