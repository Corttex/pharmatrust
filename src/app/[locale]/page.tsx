import React from 'react';
import { 
  ShieldCheck, 
  Globe, 
  Lock, 
  Zap, 
  Database, 
  Cpu, 
  Activity, 
  ArrowRight,
  CheckCircle2,
  Menu,
  Languages,
  ChevronDown,
  BarChart3,
  Network,
  Terminal,
  FileText
} from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-manrope selection:bg-primary/30 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/50 backdrop-blur-xl border-b border-white/5 px-6 md:px-12 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-premium group-hover:scale-110 transition-transform">
              <ShieldCheck className="text-primary-foreground w-6 h-6" />
            </div>
            <span className="text-2xl font-black font-space tracking-tighter uppercase">Sathya <span className="text-primary">PharmaTrust</span></span>
          </div>

          <div className="hidden lg:flex items-center gap-10">
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
              <Link href="/dashboard" className="hover:text-primary transition-colors">Command Center</Link>
              <a href="#protocol" className="hover:text-primary transition-colors">Protocol</a>
              <a href="#security" className="hover:text-primary transition-colors">Security</a>
              <a href="#stats" className="hover:text-primary transition-colors">Network Stats</a>
            </div>
            
            <div className="h-4 w-px bg-white/10 mx-2"></div>
            
            {/* Language Switcher */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 group cursor-pointer hover:border-primary/30 transition-all">
                <Languages className="w-3.5 h-3.5 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest">US (EN)</span>
                <ChevronDown className="w-3 h-3 text-muted-foreground" />
                
                {/* Dropdown Placeholder */}
                <div className="absolute top-full mt-2 right-0 w-48 bg-background/95 backdrop-blur-2xl border border-white/5 rounded-2xl p-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all shadow-2xl z-[60]">
                   {['US (EN)', 'PT (BR)', 'ES (ES)', 'RU (RU)', 'IT (IT)', 'FR (FR)'].map((lang) => (
                     <button key={lang} className="w-full text-left px-4 py-2 hover:bg-primary/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors">
                       {lang}
                     </button>
                   ))}
                </div>
              </div>

              <Link href="/auth" className="btn-primary py-2.5 px-6 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group">
                Access Node
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          
          <button className="lg:hidden p-2 hover:bg-white/5 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 md:px-12 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-primary/10 blur-[120px] rounded-full -z-10 translate-x-1/4 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-secondary/10 blur-[100px] rounded-full -z-10 -translate-x-1/4 translate-y-1/4"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8 animate-fade-in">
              <Zap className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Next-Gen Immutable Infrastructure</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black font-space leading-[0.9] tracking-tighter mb-8">
              Securing <br />
              <span className="text-primary">Medicine</span> <br />
              Globally.
            </h1>
            <p className="text-xl text-muted-foreground font-medium max-w-xl leading-relaxed mb-12">
              Sathya PharmaTrust™ uses advanced cryptography and decentralized ledger technology to eliminate counterfeit drugs from the global supply chain. 
              <span className="text-foreground block mt-4 font-bold uppercase text-xs tracking-widest">Immutable. Transparent. Verified.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/auth" className="btn-primary py-5 px-10 rounded-2xl text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-2xl shadow-primary/20">
                Deploy Node
                <Zap className="w-4 h-4 fill-current" />
              </Link>
              <Link href="/scanner" className="btn-secondary py-5 px-10 rounded-2xl text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 border border-white/5 bg-white/5 hover:bg-white/10 backdrop-blur-md">
                Verify Product
                <ShieldCheck className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative rounded-3xl border border-white/10 overflow-hidden shadow-2xl bg-slate-950 aspect-[4/3] group-hover:scale-[1.02] transition-transform duration-700">
               <img 
                 src="/sathya_hero_lab.png" 
                 alt="Sathya PharmaTrust Laboratory" 
                 className="w-full h-full object-cover transition-all duration-1000"
               />
               
               {/* Floating Interface HUD */}
               <div className="absolute top-8 right-8 z-20 space-y-4">
                 <div className="glass px-4 py-3 rounded-2xl border border-white/10 animate-float">
                   <div className="flex items-center gap-3">
                     <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                     <span className="text-[10px] font-black uppercase tracking-widest">Active Verification</span>
                   </div>
                   <div className="text-xl font-black font-space mt-1 text-white">99.9% Compliance</div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Network Stats Section */}
      <section id="stats" className="py-24 border-y border-white/5 bg-white/2 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Total Authenticated', value: '1.2B+', sub: 'Global Units' },
              { label: 'Active Nodes', value: '4,821', sub: 'Validator Network' },
              { label: 'Trust Score', value: '100%', sub: 'Immutable Proof' },
              { label: 'Security Layer', value: 'AES-256', sub: 'Quantum Hardened' }
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-4 group-hover:text-primary transition-colors">{stat.label}</p>
                <h3 className="text-5xl font-black font-space tracking-tighter mb-2 text-white">{stat.value}</h3>
                <p className="text-xs font-bold text-primary uppercase tracking-widest">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Integration Section */}
      <section id="protocol" className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black font-space tracking-tighter mb-6 text-white">Industrial <span className="text-primary">Ecosystem</span> Integration</h2>
            <p className="text-muted-foreground font-medium max-w-2xl mx-auto">
              Sathya PharmaTrust connects directly to your manufacturing floor, providing real-time serialization and automated cryptographic proof for every unit produced.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="glass-card p-10 border-white/5 hover:border-primary/20 transition-all group relative overflow-hidden">
              <Terminal className="w-10 h-10 text-primary mb-8" />
              <h3 className="text-xl font-black font-space mb-4 text-white">Direct RIP Automation</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Connect directly to industrial printers (ZPL/EPL) to generate dynamic QR codes with embedded cryptographic hashes instantly.
              </p>
            </div>
            <div className="glass-card p-10 border-white/5 hover:border-secondary/20 transition-all group overflow-hidden relative">
               <div className="absolute inset-0 -z-10 opacity-30">
                 <img src="/sathya_production_line.png" className="w-full h-full object-cover" alt="" />
               </div>
               <div className="absolute inset-0 bg-black/60 -z-10"></div>
              <Network className="w-10 h-10 text-secondary mb-8" />
              <h3 className="text-xl font-black font-space mb-4 text-white">Decentralized Custody</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every hand-off in the supply chain is recorded as a new block, creating a transparent and unalterable custody chain.
              </p>
            </div>
            <div className="glass-card p-10 border-white/5 hover:border-primary/20 transition-all group relative">
              <BarChart3 className="w-10 h-10 text-primary mb-8" />
              <h3 className="text-xl font-black font-space mb-4 text-white">Real-time Analytics</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Monitor global distribution, detect diversion patterns, and identify counterfeit attempts through our predictive AI dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="security" className="py-32 px-6 md:px-12 bg-white/2 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="rounded-3xl border border-white/10 overflow-hidden shadow-2xl bg-slate-900 aspect-video group relative">
               <img 
                 src="/sathya_dashboard_mockup.png" 
                 alt="Sathya Command Center Dashboard" 
                 className="w-full h-full object-cover transition-all duration-1000"
               />
            </div>
            <div className="space-y-12">
              <div>
                <h2 className="text-4xl font-black font-space tracking-tighter mb-6 text-white">Quantum-Hardened <br />Security Architecture</h2>
                <p className="text-muted-foreground font-medium leading-relaxed">
                  Our protocol is built on the most secure cryptographic standards available, ensuring that your pharmaceutical data remains private and immutable for decades.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: ShieldCheck, title: 'Zero-Knowledge Proofs', desc: 'Verify product authenticity without exposing sensitive batch data.' },
                  { icon: Database, title: 'Immutable Ledger', desc: 'Built on SathyaChain, records cannot be altered or deleted after sync.' },
                  { icon: Cpu, title: 'API Integration', desc: 'Easy-to-use SDKs for existing ERP and Warehouse Management Systems.' }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary transition-all">
                      <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-all" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black font-space mb-2 tracking-tight text-white">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-24 px-6 md:px-12 border-t border-white/5 bg-black/60 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent -z-10"></div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
           <div className="space-y-2 text-center md:text-left">
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Strategic Alliance</p>
             <h3 className="text-xl font-bold font-space text-white/40">Certified Global Partners</h3>
           </div>
           <div className="flex flex-wrap justify-center gap-20 items-center opacity-80 hover:opacity-100 transition-all duration-1000">
             <div className="text-3xl font-black italic tracking-tighter text-white" style={{ fontFamily: 'ui-monospace, monospace' }}>BIO-GENETICS</div>
             <div className="text-4xl font-light tracking-[0.2em] uppercase text-white/90" style={{ fontFamily: 'Georgia, serif' }}>PharmaGlobal</div>
             <div className="text-2xl font-black uppercase tracking-tight text-white px-4 py-2 border-4 border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]">MED-CHAIN</div>
             <div className="text-3xl font-bold tracking-[0.3em] text-primary" style={{ fontFamily: 'var(--font-space)' }}>LOGISTICS<span className="text-white">OS</span></div>
           </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="py-20 px-8 md:px-20 border-t border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-20">
              <div className="md:col-span-2 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <ShieldCheck className="text-primary-foreground w-5 h-5" />
                  </div>
                  <span className="text-lg font-black font-space tracking-tighter">Sathya <span className="text-primary">PharmaTrust</span></span>
                </div>
                <p className="text-sm text-muted-foreground font-medium max-w-sm leading-relaxed">
                  Securing the pharmaceutical supply chain through decentralization and mathematical proof. Built by SathyaChain for a safer tomorrow.
                </p>
                <div className="flex gap-4">
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                    <Globe className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Protocol</h4>
                <ul className="space-y-4 text-xs text-muted-foreground font-bold uppercase tracking-widest">
                  <li><a href="#" className="hover:text-primary transition-colors">Nodes</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Validators</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Governance</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Ecosystem</a></li>
                </ul>
              </div>
              
              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-secondary">Resources</h4>
                <ul className="space-y-4 text-xs text-muted-foreground font-bold uppercase tracking-widest">
                  <li><a href="#" className="hover:text-primary transition-colors">Dev Portal</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                  <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                  <li><Link href="/sla" className="hover:text-primary transition-colors">SLA Agreement</Link></li>
                </ul>
              </div>
           </div>
           
           <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground">
                © 2024 - 2026 Sathya PharmaTrust. Immutable Integrity. Powered by SathyaChain.
              </p>
              <div className="flex gap-8 text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground">
                <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
                <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
                <Link href="/sla" className="hover:text-primary transition-colors">SLA</Link>
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
}
