import React, { Fragment } from 'react';
import { Network, ArrowRight, ShieldCheck, Warehouse, Truck, Factory, UserCheck, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

const nodes = [
  { id: 'factory-01', type: 'Manufacturing', name: 'Primary Production Facility', location: 'Singapore', status: 'Active', icon: Factory, color: 'text-primary' },
  { id: 'distro-01', type: 'Distribution', name: 'Global Logistics Hub', location: 'Dubai, UAE', status: 'In Transit', icon: Truck, color: 'text-secondary' },
  { id: 'warehouse-01', type: 'Storage', name: 'North America Central', location: 'New Jersey, USA', status: 'Ready', icon: Warehouse, color: 'text-foreground' },
  { id: 'pharmacy-01', type: 'Point of Sale', name: 'Enterprise Retailer Node', location: 'New York, USA', status: 'Authenticated', icon: UserCheck, color: 'text-secondary' },
];

export default function SupplyChainPage() {
  return (
    <>
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">
            <span>Platform</span>
            <span className="opacity-30">/</span>
            <span className="text-primary">Supply Chain Visualization</span>
          </div>
          <h1 className="text-4xl font-black font-space text-foreground tracking-tighter">
            Quantum Logistics Path
          </h1>
          <p className="text-sm font-medium text-muted-foreground mt-2">
            Real-time synchronization of the global custody chain.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary/10 border border-secondary/20 text-secondary">
            <Activity className="w-4 h-4 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest">Network Synced</span>
          </div>
        </div>
      </header>

      {/* Chain Visualization */}
      <div className="glass-card p-12 border-white/5 mb-8 relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          {nodes.map((node, index) => (
            <Fragment key={node.id}>
              <div className="flex flex-col items-center group">
                <div className={cn(
                  "w-20 h-20 rounded-3xl flex items-center justify-center relative transition-all duration-500",
                  "bg-black/40 border border-white/10 group-hover:border-primary group-hover:shadow-premium group-hover:scale-110 shadow-2xl shadow-black/50"
                )}>
                  <node.icon className={cn("w-10 h-10 transition-colors", node.color)} />
                  {/* Status Indicator */}
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-background border-2 border-white/10 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">{node.type}</div>
                  <div className="text-sm font-black text-foreground tracking-tight">{node.name}</div>
                  <div className="text-[10px] font-bold text-primary mt-1">{node.location}</div>
                </div>
              </div>

              {index < nodes.length - 1 && (
                <div className="hidden lg:flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary/20"></div>
                    <div className="w-1 h-1 rounded-full bg-primary/40"></div>
                    <div className="w-1 h-1 rounded-full bg-primary/60"></div>
                  </div>
                  <ArrowRight className="w-6 h-6 text-primary animate-bounce-x" />
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary/60"></div>
                    <div className="w-1 h-1 rounded-full bg-primary/40"></div>
                    <div className="w-1 h-1 rounded-full bg-primary/20"></div>
                  </div>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>

      {/* Nodes Detail Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="glass-card border-white/5 overflow-hidden">
            <div className="px-6 py-4 border-b border-white/5 bg-white/5">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-foreground">Node Integrity Monitoring</h2>
            </div>
            <div className="divide-y divide-white/5">
              {nodes.map((node) => (
                <div key={node.id} className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-black/40 border border-white/10 group-hover:border-primary/30 transition-colors">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-foreground tracking-tight">{node.name}</div>
                      <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">UID: {node.id.toUpperCase()}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] mb-1">Latency: 12ms</div>
                    <div className="text-xs font-bold text-foreground">SYNCED</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 border-primary/20 bg-primary/5">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-4">Network Load</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
                  <span>Throughput</span>
                  <span className="text-foreground">8.4k tx/s</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[72%] bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
                  <span>Reliability</span>
                  <span className="text-foreground">99.99%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[99%] bg-secondary shadow-[0_0_10px_rgba(var(--secondary),0.5)]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 border-white/5 group hover:border-secondary/30 transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
                <Network className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <div className="text-xs font-black text-foreground uppercase tracking-widest">Active Nodes</div>
                <div className="text-2xl font-black text-foreground">1,204</div>
              </div>
            </div>
            <p className="text-[10px] text-muted-foreground font-bold leading-relaxed">
              Decentralized validator nodes distributed across 4 geographic regions ensuring 0-downtime ledger availability.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

