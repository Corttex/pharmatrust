'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BellRing, ShieldAlert, CheckCircle2, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';

const alerts = [
  {
    id: 1,
    type: 'critical',
    title: 'Duplicate validation detected',
    location: 'Miami, FL',
    hash: '0x77f2d3a9b4...e2a9b4',
    time: '12m ago',
    icon: ShieldAlert,
  },
  {
    id: 2,
    type: 'info',
    title: 'Batch #44921-X serialized',
    location: 'Munich, DE',
    description: 'Verified by 12 network nodes',
    time: '1h ago',
    icon: CheckCircle2,
  },
];

const liveFeed = [
  { id: 'TX-9908...A1', status: 'Success' },
  { id: 'TX-9907...F5', status: 'Success' },
  { id: 'TX-9906...D2', status: 'Success' },
];

export function AlertsFeed() {
  return (
    <div className="glass-card flex flex-col group">
      <div className="px-6 py-4 border-b border-border bg-muted/20">
        <h3 className="font-bold flex items-center gap-2 text-sm uppercase tracking-widest">
          <BellRing className="w-4 h-4 text-primary" />
          Recent Alerts
        </h3>
      </div>
      
      <div className="flex-grow p-4 space-y-4">
        {alerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "p-4 border-l-4 rounded-r-lg transition-all",
              alert.type === 'critical' 
                ? "bg-error/5 border-error" 
                : "bg-muted/50 border-muted"
            )}
          >
            <div className="flex justify-between items-start mb-1">
              <p className={cn(
                "text-[10px] font-black uppercase tracking-widest",
                alert.type === 'critical' ? "text-error" : "text-muted-foreground"
              )}>
                {alert.type === 'critical' ? 'Fraud Detected' : 'Process Complete'}
              </p>
              <span className="text-[10px] text-muted-foreground font-bold">{alert.time}</span>
            </div>
            <p className="text-sm font-bold text-foreground mb-2">{alert.title}</p>
            
            {alert.hash && (
              <div className="bg-background/50 border border-border/50 p-2 rounded flex items-center gap-2 mb-3">
                <Terminal className="w-3 h-3 text-muted-foreground" />
                <span className="technical-hash text-[10px] text-muted-foreground break-all">
                  {alert.hash}
                </span>
              </div>
            )}
            
            <div className="flex gap-2">
              <button className={cn(
                "text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded transition-all",
                alert.type === 'critical' 
                  ? "bg-error text-white hover:bg-error/90" 
                  : "bg-primary/10 text-primary hover:bg-primary/20"
              )}>
                Investigate
              </button>
              <button className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 bg-muted text-muted-foreground rounded hover:bg-muted/80 transition-all">
                Dismiss
              </button>
            </div>
          </motion.div>
        ))}

        {/* Live Ledger Feed */}
        <div className="mt-6">
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-1 h-1 bg-secondary rounded-full animate-ping"></span>
            Live Ledger Feed
          </p>
          <div className="space-y-1">
            {liveFeed.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0 group/tx cursor-pointer hover:bg-muted/20 px-2 rounded transition-all">
                <span className="technical-hash text-[11px] text-primary group-hover/tx:text-secondary transition-colors">
                  {tx.id}
                </span>
                <span className="text-[9px] font-black uppercase tracking-tighter text-secondary bg-secondary/10 px-2 py-0.5 rounded">
                  {tx.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-border/50 text-center bg-muted/10">
        <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-secondary transition-colors">
          View All Network Activity
        </button>
      </div>
    </div>
  );
}

