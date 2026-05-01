'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Boxes, QrCode, ShieldCheck, AlertTriangle, TrendingUp, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

const kpis = [
  {
    name: 'Active Batches',
    value: '42',
    change: '+3.2%',
    icon: Boxes,
    color: 'text-primary',
    bg: 'bg-primary/10',
    sub: 'Serialized lots'
  },
  {
    name: 'Total Units',
    value: '852K',
    change: '+124k',
    icon: QrCode,
    color: 'text-secondary',
    bg: 'bg-secondary/10',
    sub: 'Individual digital twins'
  },
  {
    name: 'Validation Rate',
    value: '99.9%',
    change: 'Optimal',
    icon: ShieldCheck,
    color: 'text-success',
    bg: 'bg-success/10',
    sub: 'Cross-node verified'
  },
  {
    name: 'Fraud Detection',
    value: '02',
    change: 'Active',
    icon: AlertTriangle,
    color: 'text-error',
    bg: 'bg-error/10',
    alert: true,
    sub: 'Nodes monitoring'
  },
];

export function KPISection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {kpis.map((kpi, index) => (
        <motion.div
          key={kpi.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={cn(
            "glass-card p-6 border-white/5 group hover:border-primary/20 transition-all cursor-pointer relative overflow-hidden",
            kpi.alert && "border-error/20 bg-error/5"
          )}
        >
          {/* Decorative Pulse */}
          <div className={cn(
            "absolute -right-4 -top-4 w-24 h-24 blur-[40px] opacity-10 group-hover:opacity-30 transition-opacity",
            kpi.alert ? "bg-error" : "bg-primary"
          )}></div>

          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className={cn("p-3 rounded-xl border", 
              kpi.alert ? "bg-error/10 border-error/20" : "bg-white/5 border-white/10 group-hover:border-primary/30 transition-colors"
            )}>
              <kpi.icon className={cn("w-5 h-5", kpi.color)} />
            </div>
            <div className={cn(
              "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
              kpi.alert ? "bg-error text-white animate-pulse" : "bg-white/5 text-muted-foreground"
            )}>
              {kpi.change}
            </div>
          </div>

          <div className="relative z-10">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">{kpi.name}</p>
            <div className="flex items-end justify-between">
              <h2 className="text-4xl font-black font-space tracking-tight text-foreground">{kpi.value}</h2>
              <div className="flex flex-col items-end">
                <Activity className={cn("w-4 h-4 mb-1", kpi.alert ? "text-error" : "text-primary/40")} />
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-tighter whitespace-nowrap">{kpi.sub}</span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

