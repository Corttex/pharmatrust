import React from 'react';
import { ShieldCheck, Calendar, MapPin, Package, Download, Share2, CheckCircle2, History, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CertificatePage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background text-foreground font-manrope selection:bg-primary/30 py-12 px-6 overflow-x-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-secondary/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Certificate Shell */}
        <div className="glass-card border-white/10 p-0 overflow-hidden shadow-2xl shadow-black/50">
          {/* Header Banner */}
          <div className="bg-primary/10 border-b border-white/5 p-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-premium">
                <ShieldCheck className="text-primary-foreground w-10 h-10" />
              </div>
              <div>
                <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-1">Authenticity Certificate</div>
                <h1 className="text-3xl font-black font-space tracking-tighter">Verified Digital Twin</h1>
              </div>
            </div>
            <div className="flex flex-col items-center md:items-end">
              <div className="text-right">
                <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Ledger ID</div>
                <div className="text-xl font-black font-space text-foreground tracking-tight">{params.id || 'PT-992-X81'}</div>
              </div>
              <div className="mt-3 flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="text-[10px] font-black uppercase tracking-widest">Integrity Confirmed</span>
              </div>
            </div>
          </div>

          <div className="p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Product Info */}
              <div className="lg:col-span-2 space-y-8">
                <section>
                  <h2 className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                    <Package className="w-4 h-4 text-primary" />
                    Product Specifications
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Medication Name</p>
                      <p className="text-lg font-black text-foreground">Tirzepatide 15mg</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Manufacturer</p>
                      <p className="text-lg font-black text-foreground">METRIX CHAIN� PharmaTrust Global</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Manufacturing Date</p>
                      <p className="text-lg font-black text-foreground">Oct 12, 2024</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Expiration Date</p>
                      <p className="text-lg font-black text-foreground text-error">Oct 11, 2026</p>
                    </div>
                  </div>
                </section>

                <div className="h-px w-full bg-white/5"></div>

                {/* Custody Chain */}
                <section>
                  <h2 className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                    <History className="w-4 h-4 text-secondary" />
                    Custody Chain History
                  </h2>
                  <div className="space-y-8 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-[19px] top-2 bottom-2 w-px bg-white/10"></div>

                    {[
                      { status: 'Delivery Confirmed', date: 'Nov 04, 2024 - 14:22', loc: 'Final Destination (New York)', active: true },
                      { status: 'Passed Custom Inspection', date: 'Nov 02, 2024 - 09:15', loc: 'Port Authority (USA)', active: false },
                      { status: 'Serialized at Facility', date: 'Oct 15, 2024 - 23:50', loc: 'Origin Node (Singapore)', active: false },
                    ].map((step, i) => (
                      <div key={i} className="flex gap-6 relative">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center relative z-10 border",
                          step.active ? "bg-secondary/20 border-secondary text-secondary shadow-[0_0_15px_rgba(0,229,255,0.3)]" : "bg-black/40 border-white/10 text-muted-foreground"
                        )}>
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-foreground">{step.status}</p>
                          <p className="text-[10px] font-bold text-primary uppercase tracking-widest mt-0.5">{step.loc}</p>
                          <p className="text-[9px] text-muted-foreground mt-1">{step.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-8">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-32 h-32 bg-white rounded-xl p-2 mb-6">
                      <div className="w-full h-full bg-[url('https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=PT-992-X81')] bg-cover"></div>
                    </div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">Cryptographic Anchor</p>
                    <code className="text-[10px] font-mono text-primary break-all bg-black/40 p-3 rounded-lg border border-white/5">
                      0x7e8f12a99c3d4b5c6f7e8a9b0c1d2e3f4a5b6c7d
                    </code>
                  </div>
                </div>

                <div className="glass-card p-6 border-secondary/20 bg-secondary/5">
                  <h3 className="text-xs font-black text-secondary uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    Security Notice
                  </h3>
                  <p className="text-[11px] font-medium text-muted-foreground leading-relaxed">
                    This certificate is a unique digital twin anchored to the METRIX CHAIN� PharmaTrust blockchain. Any discrepancy in the physical packaging or serial number should be reported immediately to the regulatory authorities.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="bg-white/5 border-t border-white/5 p-6 flex justify-between items-center">
            <button className="flex items-center gap-2 text-xs font-black text-muted-foreground uppercase tracking-widest hover:text-foreground transition-colors">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
            <button className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest hover:text-secondary transition-colors">
              <Share2 className="w-4 h-4" />
              Verify Link
            </button>
          </div>
        </div>

        {/* Global Footer */}
        <div className="mt-12 text-center opacity-40">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">METRIX CHAIN� Immutable Ledger v4.0.0</p>
          <p className="text-[8px] text-muted-foreground mt-2">© 2024 - 2026 METRIX CHAIN� PharmaTrust. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

