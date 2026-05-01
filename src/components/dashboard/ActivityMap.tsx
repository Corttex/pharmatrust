'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Maximize2, Activity } from 'lucide-react';
import Image from 'next/image';

export function ActivityMap() {
  return (
    <div className="lg:col-span-2 glass-card overflow-hidden flex flex-col group">
      <div className="px-6 py-4 border-b border-border flex justify-between items-center bg-muted/20">
        <h3 className="font-bold flex items-center gap-2 text-sm uppercase tracking-widest">
          <Globe className="w-4 h-4 text-primary" />
          Validation Activity Map
        </h3>
        <div className="flex gap-2">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-primary/10 rounded text-[10px] font-bold text-primary">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
            REAL-TIME
          </div>
          <button className="p-1 hover:bg-muted rounded transition-all">
            <Maximize2 className="w-3 h-3 text-muted-foreground" />
          </button>
        </div>
      </div>
      
      <div className="relative flex-grow min-h-[400px] bg-slate-900 overflow-hidden">
        {/* The generated image would go here in production. Using a placeholder or the actual path if available */}
        <div className="absolute inset-0 opacity-60 mix-blend-screen grayscale group-hover:grayscale-0 transition-all duration-700">
           {/* Placeholder for the generated image */}
           <div className="w-full h-full bg-[url('/pharma_global_map_hud.png')] bg-cover bg-center"></div>
        </div>

        {/* Scan Line Effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            initial={{ y: -100 }}
            animate={{ y: 500 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent shadow-[0_0_15px_var(--primary)]"
          />
        </div>

        {/* Pulse Markers */}
        <div className="absolute top-1/3 left-1/4">
          <div className="relative">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <div className="absolute inset-0 w-3 h-3 bg-primary rounded-full animate-ping opacity-75"></div>
          </div>
        </div>

        <div className="absolute top-1/2 right-1/3">
          <div className="relative">
            <div className="w-3 h-3 bg-secondary rounded-full"></div>
            <div className="absolute inset-0 w-3 h-3 bg-secondary rounded-full animate-ping opacity-75"></div>
          </div>
        </div>

        <div className="absolute bottom-1/4 right-1/4">
          <div className="relative">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <div className="absolute inset-0 w-3 h-3 bg-error rounded-full animate-ping opacity-75"></div>
            <div className="absolute top-4 left-4 glass p-2 rounded-md border border-error/30 whitespace-nowrap z-10 shadow-xl">
              <p className="text-[10px] font-black text-error uppercase tracking-tighter">Fraud Detected</p>
              <p className="text-[11px] font-bold text-foreground">Batch #AY-90115: Miami Hub</p>
            </div>
          </div>
        </div>

        {/* Stats Overlay */}
        <div className="absolute bottom-4 left-4 flex gap-4">
          <div className="glass px-3 py-2 rounded border border-white/10">
            <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest">Active Nodes</p>
            <p className="text-sm font-black font-space">2,148</p>
          </div>
          <div className="glass px-3 py-2 rounded border border-white/10">
            <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest">TPS Rate</p>
            <p className="text-sm font-black font-space text-secondary">841 tx/s</p>
          </div>
        </div>
      </div>
    </div>
  );
}

