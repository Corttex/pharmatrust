import React from 'react';
import { KPISection } from '@/components/dashboard/KPISection';
import { ActivityMap } from '@/components/dashboard/ActivityMap';
import { AlertsFeed } from '@/components/dashboard/AlertsFeed';
import { BatchTable } from '@/components/dashboard/BatchTable';

export default function DashboardPage() {
  return (
    <>
      <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-black font-space text-foreground tracking-tighter uppercase">
            Command <span className="text-primary">Center</span>
          </h1>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Ledger Node: <span className="text-primary">7741-B8-FRANKFURT</span>
          </p>
        </div>
        <div className="flex flex-col md:items-end gap-3">
          <div className="flex gap-2">
            <div className="px-3 py-1 rounded-lg bg-emerald-400/10 border border-emerald-400/20 text-[10px] font-black text-emerald-400 uppercase tracking-widest">Sync: 100%</div>
            <div className="px-3 py-1 rounded-lg bg-blue-400/10 border border-blue-400/20 text-[10px] font-black text-blue-400 uppercase tracking-widest">Rep: 99.8</div>
          </div>
          <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">
            Block Height: <span className="text-foreground">#18,442,109</span>
          </p>
        </div>
      </header>

      {/* KPI Bento Grid */}
      <KPISection />

      {/* Main Grid: Map & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ActivityMap />
        <AlertsFeed />
      </div>

      {/* Batch Table */}
      <BatchTable />
    </>
  );
}

