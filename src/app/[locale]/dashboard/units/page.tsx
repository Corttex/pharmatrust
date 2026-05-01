import { Search, Filter, QrCode, ShieldCheck, History, MoreVertical, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockUnits = [
  { id: 'SN-7741-8819-001', product: 'Tirzepatide 15mg', batch: 'LOT-2024-8819A', status: 'In Transit', location: 'Warehouse NJ', hash: '0x7e8...f2a' },
  { id: 'SN-7741-8819-002', product: 'Tirzepatide 15mg', batch: 'LOT-2024-8819A', status: 'Authenticated', location: 'Retailer NY', hash: '0xa1b...c3d' },
  { id: 'SN-7741-9120-104', product: 'Semaglutide 2.4mg', batch: 'LOT-2024-9120B', status: 'Delivered', location: 'Patient Residence', hash: '0x3e4...b5c' },
  { id: 'SN-7741-0021-952', product: 'Liraglutide 6mg/mL', batch: 'LOT-2024-0021C', status: 'Flagged', location: 'Unknown Origin', hash: '0xff0...00a' },
  { id: 'SN-7741-5541-012', product: 'Tirzepatide 15mg', batch: 'LOT-2024-5541X', status: 'Manufacturing', location: 'Production Line B', hash: '0xbc1...d2e' },
];

export default function UnitsPage() {
  return (
    <>
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">
            <span>Inventory</span>
            <span className="opacity-30">/</span>
            <span className="text-primary">Serialized Units</span>
          </div>
          <h1 className="text-4xl font-black font-space text-foreground tracking-tighter">
            Unit Authentication Node
          </h1>
          <p className="text-sm font-medium text-muted-foreground mt-2">
            Track individual item life-cycles and cryptographic proof of custody.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl btn-primary text-xs font-black uppercase tracking-tight shadow-premium group">
            <QrCode className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Scanner Mode
          </button>
        </div>
      </header>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 p-4 glass-card border-white/5">
        <div className="relative w-full md:w-[480px] group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search Serial ID (GS1), Hash or Digital Twin ID..." 
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-transparent focus:border-primary/30 rounded-xl focus:ring-0 text-sm font-medium transition-all"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-muted-foreground hover:bg-white/10 transition-all">
            <History className="w-4 h-4" />
            Audit History
          </button>
          <button className="p-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-muted-foreground transition-all">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Units Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockUnits.map((unit) => (
          <div key={unit.id} className="glass-card border-white/5 p-1 hover:border-primary/20 transition-all group overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/5 border border-primary/10">
                    <QrCode className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-0.5">S/N Verified</div>
                    <div className="text-lg font-black text-foreground font-space">{unit.id}</div>
                  </div>
                </div>
                <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                  <MoreVertical className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground font-bold uppercase tracking-widest">Product</span>
                  <span className="text-foreground font-black">{unit.product}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground font-bold uppercase tracking-widest">Origin Batch</span>
                  <span className="text-primary font-black underline decoration-primary/30 underline-offset-4 cursor-pointer hover:text-secondary transition-colors">{unit.batch}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground font-bold uppercase tracking-widest">Custody Location</span>
                  <span className="text-foreground font-black">{unit.location}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-black/20 border border-white/5 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em]">Ledger Hash</span>
                  <ShieldCheck className="w-3 h-3 text-secondary" />
                </div>
                <code className="text-xs font-mono text-primary/80 break-all">{unit.hash}</code>
              </div>

              <div className="flex items-center justify-between">
                <div className={cn(
                  "px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border",
                  unit.status === 'Authenticated' && "bg-secondary/10 border-secondary/20 text-secondary",
                  unit.status === 'In Transit' && "bg-primary/10 border-primary/20 text-primary",
                  unit.status === 'Flagged' && "bg-error/10 border-error/20 text-error",
                  unit.status === 'Delivered' && "bg-muted/10 border-muted/20 text-muted-foreground",
                  unit.status === 'Manufacturing' && "bg-white/5 border-white/10 text-foreground"
                )}>
                  {unit.status}
                </div>
                <button className="flex items-center gap-1.5 text-[10px] font-black text-primary uppercase tracking-widest hover:text-secondary transition-colors group/btn">
                  View Certificate
                  <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-8 flex justify-center">
        <div className="flex items-center gap-2 p-1 rounded-xl glass-card border-white/5">
          <button className="px-4 py-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30" disabled>Previous</button>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((page) => (
              <button key={page} className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all",
                page === 1 ? "bg-primary text-primary-foreground shadow-premium" : "hover:bg-white/5 text-muted-foreground"
              )}>
                {page}
              </button>
            ))}
          </div>
          <button className="px-4 py-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors">Next</button>
        </div>
      </div>
    </>
  );
}

