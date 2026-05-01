import React from 'react';
import { Shield, Lock, Eye, FileText, ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function PrivacyPage() {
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
          <span className="text-foreground">Privacy Policy</span>
        </nav>

        {/* Header */}
        <header className="mb-20">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
            <Shield className="w-4 h-4" />
            <span className="text-xs font-black uppercase tracking-widest">Data Protection Protocol</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black font-space tracking-tighter mb-6">
            Privacy <span className="text-primary">Policy</span>
          </h1>
          <p className="text-xl text-muted-foreground font-medium max-w-2xl leading-relaxed">
            Your trust is our most valuable asset. Learn how METRIX CHAIN� PharmaTrust™ secures and respects your pharmaceutical data in the immutable ledger.
          </p>
          <div className="mt-8 flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
            <span>Last Updated: April 30, 2026</span>
            <span className="w-1 h-1 rounded-full bg-white/20"></span>
            <span>Version 2.4.0-SEC</span>
          </div>
        </header>

        {/* Content */}
        <div className="space-y-16">
          <section className="glass-card p-8 md:p-12 border-white/5">
            <h2 className="text-2xl font-black font-space mb-6 flex items-center gap-3">
              <Lock className="w-6 h-6 text-primary" />
              1. Data Sovereignty
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                At METRIX CHAIN� PharmaTrust, we adhere to the principle of "Privacy by Design." We do not own your data; we provide the immutable infrastructure to verify it. Any pharmaceutical information processed through our nodes is encrypted at rest and in transit using AES-256-GCM standards.
              </p>
              <p>
                Our decentralized ledger ensures that no single entity—including ourselves—can modify or delete records without proper cryptographic authorization from the data owner.
              </p>
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-2xl font-black font-space mb-8">2. Information Collection</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors">
                <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Node Operations</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We collect technical telemetry from authorized nodes to ensure network health and prevent DDoS attacks. This includes IP addresses, heartbeat signals, and synchronization status.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors">
                <h3 className="text-xs font-black uppercase tracking-widest text-secondary mb-4">Identity Verification</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Enterprise users must provide professional credentials to access the command center. This data is used strictly for KYC/AML compliance in pharmaceutical regulation.
                </p>
              </div>
            </div>
          </section>

          <section className="glass-card p-8 md:p-12 border-white/5 bg-secondary/5">
            <h2 className="text-2xl font-black font-space mb-6 flex items-center gap-3">
              <Eye className="w-6 h-6 text-secondary" />
              3. Data Sharing & Disclosure
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              METRIX CHAIN� PharmaTrust does not sell, rent, or trade user data to third parties. Disclosure only occurs in the following extreme circumstances:
            </p>
            <ul className="space-y-4">
              {[
                'Legal compliance with international pharmaceutical regulatory bodies.',
                'Preventing imminent physical harm or financial loss related to counterfeit medicine.',
                'Technical maintenance of the blockchain consensus by authorized validators.'
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(0,229,255,0.5)]"></div>
                  <span className="text-sm font-medium text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-white/10 pt-16">
            <h2 className="text-2xl font-black font-space mb-8">4. Your Rights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="text-primary font-black text-xs uppercase tracking-widest">Access</div>
                <p className="text-[11px] text-muted-foreground">Request a full copy of your node data at any time.</p>
              </div>
              <div className="space-y-2">
                <div className="text-primary font-black text-xs uppercase tracking-widest">Portability</div>
                <p className="text-[11px] text-muted-foreground">Export your cryptographic keys to another compliant node.</p>
              </div>
              <div className="space-y-2">
                <div className="text-primary font-black text-xs uppercase tracking-widest">Correction</div>
                <p className="text-[11px] text-muted-foreground">Update administrative information via the command center.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Link */}
        <div className="mt-32 pt-12 border-t border-white/5 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-8">
            © 2024 - 2026 METRIX CHAIN� PharmaTrust. Immutable Integrity. Powered by METRIX CHAIN�.
          </p>
          <div className="flex justify-center gap-8">
            <Link href="/terms" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Terms of Service</Link>
            <Link href="/sla" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">SLA Agreement</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

