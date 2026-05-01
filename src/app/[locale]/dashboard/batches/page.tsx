import { BatchTable } from '@/components/dashboard/BatchTable';
import { PlusCircle, Download, Filter, Search, Package } from 'lucide-react';

export default function BatchesPage() {
  return (
    <>
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">
            <span>Logistics</span>
            <span className="opacity-30">/</span>
            <span className="text-primary">Batch Management</span>
          </div>
          <h1 className="text-4xl font-black font-space text-foreground tracking-tighter">
            Batch Integrity Ledger
          </h1>
          <p className="text-sm font-medium text-muted-foreground mt-2">
            Manage serialized lot production and blockchain validation states.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold transition-all text-foreground">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl btn-primary text-xs font-black uppercase tracking-tight shadow-premium group">
            <PlusCircle className="w-4 h-4 group-hover:rotate-90 transition-transform" />
            Create New Batch
          </button>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Active Batches', value: '42', trend: '+3%', icon: Package },
          { label: 'Printed Units', value: '852,104', sub: 'Total serialized', icon: Download },
          { label: 'Audit Score', value: '99.9%', trend: 'Optimal', icon: Filter },
          { label: 'Draft Lots', value: '07', sub: 'Awaiting sig', icon: Search },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 border-white/5 group hover:border-primary/20 transition-all">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.label}</span>
              <stat.icon className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-black text-foreground tracking-tight">{stat.value}</div>
            <div className="mt-2 text-[10px] font-bold text-secondary uppercase flex items-center gap-1">
              {stat.trend && <span className="flex items-center gap-0.5"><span className="w-1 h-1 rounded-full bg-secondary animate-pulse"></span> {stat.trend}</span>}
              {stat.sub && <span className="text-muted-foreground">{stat.sub}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 p-4 glass-card border-white/5">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search lot, product or serial..." 
            className="w-full pl-12 pr-4 py-2.5 bg-white/5 border border-transparent focus:border-primary/30 rounded-xl focus:ring-0 text-sm font-medium transition-all"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select className="bg-white/5 border-none focus:ring-0 rounded-xl px-4 py-2.5 text-xs font-bold text-muted-foreground cursor-pointer hover:bg-white/10 transition-colors w-full md:w-auto">
            <option>All Products</option>
            <option>Tirzepatide</option>
            <option>Semaglutide</option>
          </select>
          <select className="bg-white/5 border-none focus:ring-0 rounded-xl px-4 py-2.5 text-xs font-bold text-muted-foreground cursor-pointer hover:bg-white/10 transition-colors w-full md:w-auto">
            <option>Any Status</option>
            <option>Active</option>
            <option>Printed</option>
            <option>Draft</option>
          </select>
          <button className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-muted-foreground transition-all">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Table */}
      <BatchTable />
      
      {/* Footer Info */}
      <div className="mt-12 p-8 glass-card border-primary/10 overflow-hidden relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent z-0"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex-1">
            <h3 className="text-xl font-black text-foreground mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Blockchain Synced Verification
            </h3>
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              Every batch listed here is cryptographically anchored to the PharmaTrust Immutable Ledger. 
              The validation protocol ensures that units are untamperable from manufacturing to final patient delivery.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10 min-w-[120px]">
              <div className="text-2xl font-black text-secondary">99.9%</div>
              <div className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mt-1">Node Health</div>
            </div>
            <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10 min-w-[120px]">
              <div className="text-2xl font-black text-primary">0.04s</div>
              <div className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mt-1">Validation Latency</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

