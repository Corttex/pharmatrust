import React from 'react';
import { Gavel, Scale, ShieldAlert, Globe, ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 py-20 px-6">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-12">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">Terms of Service</span>
        </nav>

        {/* Header */}
        <header className="mb-20">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
            <Gavel className="w-4 h-4" />
            <span className="text-xs font-black uppercase tracking-widest">Legal Governance Framework</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black font-space tracking-tighter mb-6">
            Terms of <span className="text-primary">Service</span>
          </h1>
          <p className="text-xl text-muted-foreground font-medium max-w-2xl leading-relaxed">
            Operating within the METRIX CHAIN™ PharmaTrust™ ecosystem requires adherence to international pharmaceutical standards and cryptographic integrity.
          </p>
          <div className="mt-8 flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
            <span>Effective Date: April 30, 2024</span>
            <span className="w-1 h-1 rounded-full bg-white/20"></span>
            <span>Revision: 1.2.0-LEGAL</span>
          </div>
        </header>

        {/* Content */}
        <div className="space-y-16">
          <section className="glass-card p-8 md:p-12 border-white/5">
            <h2 className="text-2xl font-black font-space mb-6 flex items-center gap-3">
              <Globe className="w-6 h-6 text-primary" />
              1. Global Usage Agreement
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                By accessing the METRIX CHAIN™ PharmaTrust platform or deploying a node on our network, you agree to be bound by these Terms of Service. This platform is intended exclusively for authorized pharmaceutical entities, including manufacturers, distributors, and certified pharmacies.
              </p>
              <p>
                Unauthorized use of our API or ledger infrastructure is strictly prohibited and may result in immediate cryptographic blacklisting and legal action under the International Medical Products Anti-Counterfeiting Taskforce (IMPACT) guidelines.
              </p>
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-2xl font-black font-space mb-8">2. Operational Integrity</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl bg-white/5 border border-white/5">
                <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Immutable Responsibility</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Users are solely responsible for the data they commit to the ledger. Once written, records are immutable. METRIX CHAIN™ PharmaTrust cannot undo or alter legitimate blockchain transactions.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-white/5 border border-white/5">
                <h3 className="text-xs font-black uppercase tracking-widest text-secondary mb-4">Security Standards</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You must maintain the security of your cryptographic keys and node credentials. Compromise of a private key constitutes a breach of these terms and requires immediate notification.
                </p>
              </div>
            </div>
          </section>

          <section className="glass-card p-8 md:p-12 border-error/20 bg-error/5">
            <h2 className="text-2xl font-black font-space mb-6 flex items-center gap-3 text-error">
              <ShieldAlert className="w-6 h-6" />
              3. Prohibited Activities
            </h2>
            <ul className="space-y-4">
              {[
                'Attempting to reverse-engineer the METRIX CHAIN™ immutable consensus algorithm.',
                'Submitting false or manipulated clinical data to the ledger.',
                'Using the platform to distribute non-certified or expired medical products.',
                'Disrupting the synchronization of other authorized network nodes.'
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-error"></div>
                  <span className="text-sm font-medium text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-white/10 pt-16">
            <h2 className="text-2xl font-black font-space mb-8 flex items-center gap-3">
              <Scale className="w-6 h-6 text-primary" />
              4. Limitation of Liability
            </h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                METRIX CHAIN™ PharmaTrust provides infrastructure "as is." While we maintain 99.99% uptime (see SLA), we are not liable for business interruptions caused by regional internet outages, hardware failures at the user node, or incorrect data entry by authorized users.
              </p>
              <p>
                In no event shall METRIX CHAIN™ PharmaTrust be liable for indirect, incidental, or consequential damages arising from the use of the immutable ledger.
              </p>
            </div>
          </section>
        </div>

        {/* Footer Link */}
        <div className="mt-32 pt-12 border-t border-white/5 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-8">
             © 2024 - 2026 METRIX CHAIN™ PharmaTrust. Immutable Integrity. Powered by METRIX CHAIN™.
          </p>
          <div className="flex justify-center gap-8">
            <Link href="/privacy" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Privacy Policy</Link>
            <Link href="/sla" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">SLA Agreement</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

