import React from 'react';
import { ShieldAlert, Lock, Fingerprint, Eye, Activity, ShieldCheck, Key, WifiOff } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function SecurityPage() {
  const securityChecks = [
    { name: 'End-to-End Encryption', status: 'Optimal', icon: Lock, color: 'text-primary' },
    { name: 'Hardware Security Module', status: 'Connected', icon: ShieldCheck, color: 'text-emerald-400' },
    { name: 'Zero-Knowledge Proofs', status: 'Active', icon: Fingerprint, color: 'text-blue-400' },
    { name: 'Intrusion Detection', status: 'Monitoring', icon: Eye, color: 'text-amber-400' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black font-space tracking-tighter uppercase">
            Security <span className="text-primary">Hub</span>
          </h1>
          <p className="text-muted-foreground mt-1 font-medium">Quantum-resistant security protocols for industrial pharmaceutical integrity.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-sm font-bold">
            <ShieldCheck className="w-4 h-4" />
            Security Score: 98/100
          </div>
        </div>
      </header>

      {/* Security Monitoring */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {securityChecks.map((check) => (
          <Card key={check.name} className="p-6 bg-white/[0.02] border-white/5 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10">
              <div className={cn("p-3 rounded-xl bg-white/5 w-fit mb-4", check.color)}>
                <check.icon className="w-6 h-6" />
              </div>
              <p className="text-2xl font-black font-space mb-1 tracking-tighter">{check.status}</p>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{check.name}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Threats */}
        <Card className="lg:col-span-2 bg-white/[0.02] border-white/5 p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Live Security Traffic
            </h2>
            <div className="flex gap-4 text-[10px] font-black text-muted-foreground uppercase">
              <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Authorized</span>
              <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-red-400" /> Blocked</span>
            </div>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/20 transition-all">
                <div className="flex items-center gap-4">
                  <div className={cn("p-2 rounded-lg", i === 3 ? "bg-red-400/10 text-red-400" : "bg-primary/10 text-primary")}>
                    {i === 3 ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold font-space">{i === 3 ? 'Malicious Auth Attempt' : 'Encrypted Handshake'}</p>
                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">
                      IP: 185.2{i}.{i * 10}.{i * 5} • {i * 2} minutes ago
                    </p>
                  </div>
                </div>
                <span className={cn(
                  "text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded",
                  i === 3 ? "bg-red-400/10 text-red-400 border border-red-400/20" : "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
                )}>
                  {i === 3 ? 'Blocked' : 'Verified'}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Security Controls */}
        <Card className="bg-white/[0.02] border-white/5 p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <h2 className="text-sm font-black uppercase tracking-widest">Global Controls</h2>
            
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black text-primary uppercase">Mainnet Firewall</span>
                  <div className="w-8 h-4 rounded-full bg-primary relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 w-3 h-3 rounded-full bg-white" />
                  </div>
                </div>
                <p className="text-[10px] text-primary/70 font-bold leading-relaxed">Advanced DDoS protection and IP whitelisting enabled for all industrial nodes.</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black text-muted-foreground uppercase">Air-Gap Recovery</span>
                  <div className="w-8 h-4 rounded-full bg-white/10 relative cursor-pointer">
                    <div className="absolute left-0.5 top-0.5 w-3 h-3 rounded-full bg-white/20" />
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground/70 font-bold leading-relaxed">Emergency offline recovery protocols for cryptographic keys and ledger status.</p>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/5">
            <button className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-sm font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              <Key className="w-4 h-4" />
              Rotate Master Keys
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

