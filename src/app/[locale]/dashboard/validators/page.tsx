import React from 'react';
import { UserCheck, ShieldCheck, Zap, Coins, Award, Fingerprint } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function ValidatorsPage() {
  const validatorStats = [
    { label: 'Total Staked', value: '45.2M TST', icon: Coins, color: 'text-primary' },
    { label: 'Active Validators', value: '150', icon: UserCheck, color: 'text-emerald-400' },
    { label: 'Avg Performance', value: '98.8%', icon: Zap, color: 'text-amber-400' },
    { label: 'Trust Score', value: 'AA+', icon: ShieldCheck, color: 'text-blue-400' },
  ];

  const validators = [
    { name: 'METRIX CHAIN™ Labs Genesis', stake: '5.2M TST', commission: '5%', performance: '100%', status: 'Active', identity: 'Verified' },
    { name: 'BioGenetics Foundation', stake: '4.8M TST', commission: '8%', performance: '99.9%', status: 'Active', identity: 'Verified' },
    { name: 'PharmaGlobal Trust', stake: '3.1M TST', commission: '10%', performance: '98.2%', status: 'Active', identity: 'Verified' },
    { name: 'MedChain Alliance', stake: '2.9M TST', commission: '5%', performance: '99.5%', status: 'Active', identity: 'Verified' },
    { name: 'LogisticsOS Node', stake: '1.5M TST', commission: '12%', performance: '95.4%', status: 'Jailed', identity: 'Unverified' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black font-space tracking-tighter uppercase">
            Network <span className="text-primary">Validators</span>
          </h1>
          <p className="text-muted-foreground mt-1 font-medium">Verified institutions securing the pharmaceutical supply chain ledger.</p>
        </div>
        <button className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-premium">
          Become a Validator
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {validatorStats.map((stat) => (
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

      {/* Validator List */}
      <Card className="bg-white/[0.02] border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-sm font-black uppercase tracking-widest">Global Validator Registry</h2>
          <div className="flex gap-2">
            <div className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-black text-muted-foreground uppercase">Epoch: 1,482</div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.01]">
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Identity & Name</th>
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Total Stake</th>
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Performance</th>
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Commission</th>
                <th className="p-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {validators.map((v) => (
                <tr key={v.name} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                        <Fingerprint className={cn("w-5 h-5", v.identity === 'Verified' ? "text-primary" : "text-muted-foreground")} />
                      </div>
                      <div>
                        <div className="text-sm font-bold font-space group-hover:text-primary transition-colors">{v.name}</div>
                        <div className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">{v.identity}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-bold text-white font-space">{v.stake}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-emerald-400 font-space">{v.performance}</span>
                      <Award className="w-3 h-3 text-amber-400" />
                    </div>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground font-medium">{v.commission}</td>
                  <td className="p-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tight",
                      v.status === 'Active' ? "bg-emerald-400/10 text-emerald-400" : "bg-red-400/10 text-red-400"
                    )}>
                      {v.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

