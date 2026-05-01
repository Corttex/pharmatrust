'use client';

import React from 'react';
import { 
  ShieldCheck, 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity, 
  Clock, 
  Fingerprint,
  Download
} from 'lucide-react';
import { cn } from '@/lib/utils';

const auditLogs = [
  { id: 'LOG-001', event: 'Batch Sealed', user: 'Admin Master', status: 'Cryptographic Success', time: '2 mins ago', type: 'security' },
  { id: 'LOG-002', event: 'Unit Verification', user: 'External Node PT-22', status: 'Authenticated', time: '15 mins ago', type: 'auth' },
  { id: 'LOG-003', event: 'API Key Rotated', user: 'System Root', status: 'System Update', time: '1 hour ago', type: 'system' },
  { id: 'LOG-004', event: 'Bulk Label Generation', user: 'Admin Master', status: 'Processing', time: '2 hours ago', type: 'action' },
  { id: 'LOG-005', event: 'Unauthorized Access Attempt', user: 'Unknown IP (192.168.1.1)', status: 'Blocked', time: '5 hours ago', type: 'warning' },
  { id: 'LOG-006', event: 'Supply Chain Update', user: 'Logistics Node 04', status: 'Updated', time: '1 day ago', type: 'action' },
];

export default function AuditLogsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-secondary uppercase tracking-[0.2em]">
            <Activity className="w-4 h-4" />
            <span>Immutable Ledger</span>
          </div>
          <h1 className="text-4xl font-black font-space text-foreground tracking-tighter">
            Audit Logs
          </h1>
          <p className="text-sm font-medium text-muted-foreground mt-2">
            Real-time cryptographic proof of every operation within the PharmaTrust Node.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-black uppercase tracking-tight hover:bg-white/10 transition-all">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Security Events', value: '1,284', icon: ShieldCheck, color: 'text-primary' },
          { label: 'Active Sessions', value: '42', icon: Clock, color: 'text-secondary' },
          { label: 'Verified Hashes', value: '2.4M', icon: Fingerprint, color: 'text-accent' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 border-white/5 relative overflow-hidden group">
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
                <h3 className="text-3xl font-black text-foreground font-space">{stat.value}</h3>
              </div>
              <div className={cn("p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 glass-card border-white/5 bg-black/20">
        <div className="relative w-full md:w-[480px] group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search Event ID, User or Cryptographic Hash..." 
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-transparent focus:border-primary/30 rounded-xl focus:ring-0 text-sm font-medium transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold text-muted-foreground transition-all">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Audit Table */}
      <div className="glass-card border-white/5 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Event ID</th>
              <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Activity</th>
              <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Operator</th>
              <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Timestamp</th>
              <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest text-right">Proof</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {auditLogs.map((log) => (
              <tr key={log.id} className="group hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <span className="text-xs font-mono text-muted-foreground">{log.id}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      log.type === 'security' && "bg-primary shadow-[0_0_10px_rgba(59,130,246,0.5)]",
                      log.type === 'auth' && "bg-secondary",
                      log.type === 'warning' && "bg-error",
                      log.type === 'action' && "bg-accent",
                      log.type === 'system' && "bg-zinc-500"
                    )}></div>
                    <span className="text-sm font-bold text-foreground">{log.event}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-medium text-muted-foreground">{log.user}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-medium text-muted-foreground">{log.time}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                    log.status === 'Cryptographic Success' && "bg-primary/10 text-primary border border-primary/20",
                    log.status === 'Authenticated' && "bg-secondary/10 text-secondary border border-secondary/20",
                    log.status === 'Blocked' && "bg-error/10 text-error border border-error/20",
                    log.status === 'Processing' && "bg-accent/10 text-accent border border-accent/20",
                    log.status === 'Updated' && "bg-muted/10 text-muted-foreground border border-muted/20",
                    log.status === 'System Update' && "bg-white/5 text-foreground border border-white/10"
                  )}>
                    {log.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:text-primary transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

