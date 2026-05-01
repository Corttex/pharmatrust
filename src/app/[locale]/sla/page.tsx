import React from 'react';
import { Activity, Zap, Server, ShieldCheck, ChevronRight, Clock } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function SLAPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 py-20 px-6">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-12">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">Service Level Agreement</span>
        </nav>

        {/* Header */}
        <header className="mb-20">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
            <Activity className="w-4 h-4" />
            <span className="text-xs font-black uppercase tracking-widest">Performance & Availability Standards</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black font-space tracking-tighter mb-6">
            Service Level <span className="text-primary">Agreement</span>
          </h1>
          <p className="text-xl text-muted-foreground font-medium max-w-2xl leading-relaxed">
            METRIX CHAIN� PharmaTrust™ guarantees mission-critical uptime and cryptographic reliability for global pharmaceutical supply chains.
          </p>
          <div className="mt-8 flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
            <span>Effective: 2024 - 2026 Operations</span>
            <span className="w-1 h-1 rounded-full bg-white/20"></span>
            <span>Uptime Target: 99.99%</span>
          </div>
        </header>

        {/* SLA Metrics Bento */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: Zap, label: 'Uptime', value: '99.99%', sub: 'Immutable Consensus' },
            { icon: Clock, label: 'API Latency', value: '< 200ms', sub: 'Global Edge Nodes' },
            { icon: ShieldCheck, label: 'Integrity', value: '100%', sub: 'No-Fork Guarantee' },
          ].map((metric, i) => (
            <div key={i} className="glass-card p-8 border-white/5 bg-white/2">
              <metric.icon className="w-6 h-6 text-primary mb-6" />
              <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">{metric.label}</div>
              <div className="text-3xl font-black font-space text-foreground mb-1">{metric.value}</div>
              <div className="text-[10px] font-bold text-primary uppercase tracking-widest">{metric.sub}</div>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-16">
          <section className="glass-card p-8 md:p-12 border-white/5">
            <h2 className="text-2xl font-black font-space mb-6 flex items-center gap-3">
              <Server className="w-6 h-6 text-primary" />
              1. Availability Guarantee
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The METRIX CHAIN� Decentralized Ledger is architected for zero-downtime operations. We guarantee that the network will be accessible 99.99% of the time, excluding scheduled maintenance windows which are announced 72 hours in advance.
              </p>
              <p>
                Our "High-Availability Node Cluster" ensures that even if a regional data center fails, the ledger remains operational through peer-to-peer synchronization across global validators.
              </p>
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-2xl font-black font-space mb-8">2. Support & Response</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl bg-white/5 border border-white/5">
                <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Critical Response (S1)</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  For network-wide disruptions affecting batch synchronization, our enterprise response team is available 24/7/365 with a 15-minute response target.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-white/5 border border-white/5">
                <h3 className="text-xs font-black uppercase tracking-widest text-secondary mb-4">Technical Advisory (S2)</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  For API integration or node configuration inquiries, we guarantee a 4-hour response window during business hours across all time zones.
                </p>
              </div>
            </div>
          </section>

          <section className="glass-card p-8 md:p-12 border-white/5 bg-primary/5">
            <h2 className="text-2xl font-black font-space mb-6">3. Service Credits</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              In the unlikely event that our availability drops below the 99.99% threshold, enterprise clients are eligible for service credits applied to their node subscription:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Monthly Uptime Percentage</th>
                    <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-right">Service Credit</th>
                  </tr>
                </thead>
                <tbody className="text-xs font-bold uppercase tracking-widest">
                  <tr className="border-b border-white/5">
                    <td className="py-4 text-foreground">99.90% - 99.99%</td>
                    <td className="py-4 text-primary text-right">10% Credit</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-4 text-foreground">99.00% - 99.89%</td>
                    <td className="py-4 text-primary text-right">25% Credit</td>
                  </tr>
                  <tr>
                    <td className="py-4 text-foreground">Below 99.00%</td>
                    <td className="py-4 text-primary text-right">50% Credit</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Footer Link */}
        <div className="mt-32 pt-12 border-t border-white/5 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-8">
            © 2024 - 2026 METRIX CHAIN� PharmaTrust. Immutable Integrity. Powered by METRIX CHAIN�.
          </p>
          <div className="flex justify-center gap-8">
            <Link href="/privacy" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Privacy Policy</Link>
            <Link href="/terms" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Terms of Service</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

