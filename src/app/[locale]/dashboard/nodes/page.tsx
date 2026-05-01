import React from 'react';
import { Network, Server, Activity, Shield, Globe, Cpu } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

export default function NodesPage() {
  const t = useTranslations('Nodes');

  const nodeStats = [
    { label: t('activeNodes'), value: '1,284', icon: Server, color: 'text-primary' },
    { label: t('latency'), value: '14ms', icon: Cpu, color: 'text-emerald-400' },
    { label: t('uptime'), value: '99.99%', icon: Globe, color: 'text-blue-400' },
    { label: t('securityLevel'), value: 'EAL6+', icon: Shield, color: 'text-purple-400' },
  ];

  const nodes = [
    { id: 'NODE-01-ALPHA', location: 'Frankfurt, DE', status: 'Online', load: '12%', version: 'v2.4.0' },
    { id: 'NODE-02-BETA', location: 'Tokyo, JP', status: 'Online', load: '45%', version: 'v2.4.0' },
    { id: 'NODE-03-GAMMA', location: 'Sao Paulo, BR', status: 'Online', load: '28%', version: 'v2.3.9' },
    { id: 'NODE-04-DELTA', location: 'New York, US', status: 'Maintenance', load: '0%', version: 'v2.4.0' },
    { id: 'NODE-05-EPSILON', location: 'Singapore, SG', status: 'Online', load: '8%', version: 'v2.4.0' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black font-space tracking-tighter uppercase">
            {t('title').split(' ').slice(0, -2).join(' ')} <span className="text-primary">{t('title').split(' ').slice(-2).join(' ')}</span>
          </h1>
          <p className="text-muted-foreground mt-1 font-medium">{t('subtitle')}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm font-bold">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            {t('betaActive')}
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {nodeStats.map((stat) => (
          <Card key={stat.label} className="p-6 bg-white/[0.02] border-white/5 backdrop-blur-md hover:bg-white/[0.04] transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-xl bg-white/5 group-hover:scale-110 transition-transform", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black font-space">{stat.value}</span>
            </div>
            <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Node List */}
      <Card className="bg-white/[0.02] border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-sm font-black uppercase tracking-widest">{t('registryTitle')}</h2>
          <button className="text-xs font-bold text-primary hover:underline">{t('viewMap')}</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.01]">
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">{t('nodeId')}</th>
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">{t('location')}</th>
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">{t('status')}</th>
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">{t('cpuLoad')}</th>
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">{t('version')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {nodes.map((node) => (
                <tr key={node.id} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="p-4">
                    <span className="text-sm font-bold font-space group-hover:text-primary transition-colors">{node.id}</span>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground font-medium">{node.location}</td>
                  <td className="p-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tight",
                      node.status === 'Online' ? "bg-emerald-400/10 text-emerald-400" : "bg-amber-400/10 text-amber-400"
                    )}>
                      <div className={cn("w-1.5 h-1.5 rounded-full", node.status === 'Online' ? "bg-emerald-400 animate-pulse" : "bg-amber-400")} />
                      {node.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all duration-1000" 
                          style={{ width: node.load }}
                        />
                      </div>
                      <span className="text-[10px] font-black text-muted-foreground">{node.load}</span>
                    </div>
                  </td>
                  <td className="p-4 text-[10px] font-black text-muted-foreground">{node.version}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

