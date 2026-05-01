'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Filter, MoreHorizontal, ChevronRight, Download, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const batches = [
  {
    id: 'LOT-2024-8819A',
    product: 'Tirzepatide 15mg',
    origin: 'Singapore (SN-01)',
    location: 'Warehouse NJ, USA',
    status: 'Active',
    units: '25,000',
    integrity: 4,
  },
  {
    id: 'LOT-2024-9120B',
    product: 'Semaglutide 2.4mg',
    origin: 'Munich (DE-04)',
    location: 'Logistics Hub, Dubai',
    status: 'Alerted',
    units: '50,000',
    integrity: 2,
    error: true,
  },
  {
    id: 'LOT-2024-0021C',
    product: 'Liraglutide 6mg/mL',
    origin: 'Boston (US-12)',
    location: 'Manufacturing Floor',
    status: 'Processing',
    units: '12,500',
    integrity: 4,
  },
];

export function BatchTable() {
  return (
    <div className="mt-8 glass-card border-white/5 overflow-hidden shadow-2xl">
      <div className="px-6 py-5 border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 bg-white/5">
        <div>
          <h3 className="font-black text-xs uppercase tracking-[0.2em] text-foreground">Active Batch Ledger</h3>
          <p className="text-[10px] font-bold text-muted-foreground uppercase mt-1 tracking-widest">Real-time custody monitoring</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search ID..." 
              className="bg-black/20 border border-white/5 text-[11px] rounded-lg pl-9 pr-3 py-2 focus:ring-0 focus:border-primary/30 transition-all w-40"
            />
          </div>
          <button className="p-2 hover:bg-white/10 rounded-lg border border-white/5 transition-all">
            <Filter className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 border-b border-white/5 text-muted-foreground uppercase text-[9px] tracking-[0.2em] font-black">
              <th className="px-6 py-5">Batch Identifier</th>
              <th className="px-6 py-5">Product Matrix</th>
              <th className="px-6 py-5">Origin Node</th>
              <th className="px-6 py-5">Units</th>
              <th className="px-6 py-5">Integrity</th>
              <th className="px-6 py-5">Validation</th>
              <th className="px-6 py-5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {batches.map((batch, index) => (
              <motion.tr
                key={batch.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="hover:bg-primary/5 transition-all group cursor-pointer"
              >
                <td className="px-6 py-5">
                  <span className="font-mono text-xs font-black text-primary group-hover:text-secondary transition-colors tracking-widest">
                    {batch.id}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm font-black text-foreground tracking-tight">{batch.product}</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">{batch.location}</div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
                    <span className="text-[11px] font-bold text-muted-foreground">{batch.origin}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="font-mono text-xs font-black text-foreground">{batch.units}</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex gap-1">
                    {[...Array(4)].map((_, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "w-1.5 h-4 rounded-sm transition-all duration-700",
                          i < batch.integrity 
                            ? (batch.error ? "bg-error shadow-[0_0_8px_rgba(255,51,102,0.5)]" : "bg-secondary shadow-[0_0_8px_rgba(0,229,255,0.5)]") 
                            : "bg-white/10"
                        )}
                        style={{ transitionDelay: `${i * 100}ms` }}
                      />
                    ))}
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className={cn(
                    "px-3 py-1 text-[9px] font-black rounded-lg uppercase tracking-widest border",
                    batch.status === 'Alerted' 
                      ? "bg-error/10 text-error border-error/20 animate-pulse" 
                      : (batch.status === 'Processing' ? "bg-white/5 text-muted-foreground border-white/10" : "bg-secondary/10 text-secondary border-secondary/20")
                  )}>
                    {batch.status}
                  </span>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                      <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <ChevronRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="px-6 py-4 border-t border-white/5 flex justify-between items-center bg-black/20">
        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Viewing active ledger nodes</span>
        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:text-secondary transition-all group">
          <Download className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
          Export Global Manifest
        </button>
      </div>
    </div>
  );
}

