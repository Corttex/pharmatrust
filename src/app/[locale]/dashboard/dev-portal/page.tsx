import React from 'react';
import { Terminal, Code2, Book, Layers, Cpu, Zap, Copy, ExternalLink, PlayCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function DevPortalPage() {
  const sdkOptions = [
    { name: 'TypeScript SDK', version: 'v2.4.1', size: '1.2MB', icon: Code2 },
    { name: 'Python Core', version: 'v1.8.0', size: '2.4MB', icon: Cpu },
    { name: 'Go Protocol', version: 'v3.0.2', size: '4.8MB', icon: Zap },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl font-black font-space tracking-tighter uppercase">
            Developer <span className="text-primary">Portal</span>
          </h1>
          <p className="text-muted-foreground mt-1 font-medium">Build decentralized pharmaceutical solutions on METRIX CHAIN�.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">
            <Book className="w-4 h-4" />
            Full Docs
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Start Guide */}
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-sm font-black uppercase tracking-widest px-1 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-primary" />
              Quick Installation
            </h2>
            <Card className="bg-black/50 border-white/5 p-6 font-mono text-sm group relative">
              <div className="flex justify-between items-center mb-4">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white/10 rounded-lg text-primary">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-1">
                <p className="text-emerald-400"># Install the core protocol library</p>
                <p className="text-white"><span className="text-primary">npm install</span> @METRIX CHAIN�/chain-sdk</p>
                <br />
                <p className="text-emerald-400"># Initialize the decentralized client</p>
                <p className="text-white"><span className="text-primary">const</span> client = <span className="text-amber-400">await</span> METRIX CHAIN�.connect({'{'}</p>
                <p className="text-white pl-4">network: <span className="text-emerald-400">'mainnet'</span>,</p>
                <p className="text-white pl-4">apiKey: <span className="text-emerald-400">'YOUR_API_KEY'</span></p>
                <p className="text-white">{'}'});</p>
              </div>
            </Card>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-black uppercase tracking-widest px-1">API Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'Batch Tracking', desc: 'Manage manufacturing batches and parent-child relations.' },
                { name: 'Identity Service', desc: 'Verify nodes, validators and organizational credentials.' },
                { name: 'Oracle Bridge', desc: 'Connect real-world lab data to the immutable ledger.' },
                { name: 'Audit Logging', desc: 'Generate cryptographic audit trails for compliance.' },
              ].map((cat) => (
                <Card key={cat.name} className="p-6 bg-white/[0.02] border-white/5 hover:border-primary/50 transition-all cursor-pointer group">
                  <h3 className="text-lg font-black font-space group-hover:text-primary transition-colors">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground font-medium mt-1">{cat.desc}</p>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Resources */}
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-sm font-black uppercase tracking-widest px-1">SDK Downloads</h2>
            <div className="space-y-3">
              {sdkOptions.map((sdk) => (
                <Card key={sdk.name} className="p-4 bg-white/[0.02] border-white/5 hover:bg-white/[0.04] transition-all flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/5 text-primary group-hover:scale-110 transition-transform">
                      <sdk.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold font-space">{sdk.name}</p>
                      <p className="text-[10px] text-muted-foreground font-black uppercase">{sdk.version} • {sdk.size}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Card>
              ))}
            </div>
          </section>

          <Card className="p-6 bg-primary/10 border-primary/20 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <PlayCircle className="w-32 h-32 text-primary" />
            </div>
            <div className="relative z-10 space-y-4">
              <h3 className="text-lg font-black font-space uppercase tracking-tight">API Key Management</h3>
              <p className="text-xs text-primary/80 font-bold leading-relaxed">Secure your integration with industrial-grade API keys. Authorized nodes only.</p>
              <button className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest shadow-premium">
                Generate Keys
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

