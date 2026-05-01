import React from 'react';
import { Package, Briefcase, Zap, Rocket, Globe, Boxes, Layout, ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function EcosystemPage() {
  const dApps = [
    { 
      name: 'Batch Ledger Pro', 
      desc: 'Enterprise batch management and tracking for industrial pharma.', 
      category: 'Logistics',
      icon: Package,
      users: '12k',
      growth: '+24%'
    },
    { 
      name: 'PharmaAudit AI', 
      desc: 'Automated compliance and audit reporting powered by METRIX CHAIN�.', 
      category: 'Legal',
      icon: Boxes,
      users: '4.5k',
      growth: '+12%'
    },
    { 
      name: 'UnitSync', 
      desc: 'Real-time synchronization of individual medical units across networks.', 
      category: 'Network',
      icon: Zap,
      users: '8.2k',
      growth: '+40%'
    },
    { 
      name: 'TrustMarket', 
      desc: 'Verified pharmaceutical marketplace for certified wholesalers.', 
      category: 'Marketplace',
      icon: Globe,
      users: '2.1k',
      growth: '+5%'
    },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black font-space tracking-tighter uppercase">
            Platform <span className="text-primary">Ecosystem</span>
          </h1>
          <p className="text-muted-foreground mt-1 font-medium">Explore the decentralized applications and partners within METRIX CHAIN�.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-premium">
          <Rocket className="w-4 h-4" />
          Submit your dApp
        </button>
      </header>

      {/* Featured Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dApps.map((app) => (
          <Card key={app.name} className="p-8 bg-white/[0.02] border-white/5 hover:bg-white/[0.04] transition-all group overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <app.icon className="w-32 h-32" />
            </div>
            
            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-start">
                <div className="p-4 rounded-2xl bg-white/5 text-primary border border-white/10 group-hover:scale-110 transition-transform">
                  <app.icon className="w-8 h-8" />
                </div>
                <div className="flex gap-4 text-right">
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Active Users</p>
                    <p className="text-xl font-black font-space">{app.users}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Growth</p>
                    <p className="text-xl font-black font-space text-emerald-400">{app.growth}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-primary px-2 py-0.5 rounded bg-primary/10 uppercase border border-primary/20">
                    {app.category}
                  </span>
                  <div className="h-px flex-1 bg-white/5" />
                </div>
                <h3 className="text-2xl font-black font-space tracking-tight group-hover:text-primary transition-colors">{app.name}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed max-w-sm">
                  {app.desc}
                </p>
              </div>

              <button className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-primary hover:gap-4 transition-all">
                Launch Application
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* Partners Section */}
      <div className="space-y-6 pt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black uppercase tracking-widest px-1">Network Alliances</h2>
          <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">48 Strategic Partners</span>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {['BIO-GENETICS', 'PharmaGlobal', 'MED-CHAIN', 'LogisticsOS', 'SECURE-PHARMA', 'VACCINE-TRUST'].map((partner) => (
            <Card key={partner} className="p-4 bg-white/[0.01] border-white/5 hover:border-primary/20 transition-all flex items-center justify-center grayscale hover:grayscale-0 opacity-50 hover:opacity-100 cursor-pointer group">
              <span className="text-[10px] font-black font-space tracking-widest group-hover:text-primary transition-colors">{partner}</span>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

