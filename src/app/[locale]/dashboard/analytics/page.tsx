import { BarChart3, TrendingUp, ShieldCheck, Activity, Globe, Zap, AlertTriangle } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <>
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">
            <span>Platform</span>
            <span className="opacity-30">/</span>
            <span className="text-primary">Intelligence & Analytics</span>
          </div>
          <h1 className="text-4xl font-black font-space text-foreground tracking-tighter">
            Network Intelligence Hub
          </h1>
          <p className="text-sm font-medium text-muted-foreground mt-2">
            Deep insights into global authentication patterns and supply chain health.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary">
            <Zap className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Real-time Analysis</span>
          </div>
        </div>
      </header>

      {/* Analytics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Main Chart simulated */}
        <div className="md:col-span-2 glass-card p-8 border-white/5 relative overflow-hidden">
          <div className="flex justify-between items-start mb-8 relative z-10">
            <div>
              <h3 className="text-xl font-black text-foreground mb-1">Global Authentication Volume</h3>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Scanning frequency across all nodes</p>
            </div>
            <div className="flex gap-2">
              {['24H', '7D', '30D', 'ALL'].map((p) => (
                <button key={p} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-black hover:bg-primary hover:text-white transition-all">
                  {p}
                </button>
              ))}
            </div>
          </div>
          
          {/* Simulated Chart Bars */}
          <div className="flex items-end justify-between h-48 gap-2 mb-4 relative z-10">
            {[40, 70, 45, 90, 65, 80, 55, 95, 75, 60, 85, 50, 70, 90, 40].map((h, i) => (
              <div key={i} className="flex-1 group relative">
                <div 
                  className="w-full bg-primary/20 rounded-t-lg group-hover:bg-primary transition-all duration-500" 
                  style={{ height: `${h}%` }}
                ></div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-bold text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  {i+1}h
                </div>
              </div>
            ))}
          </div>
          <div className="h-px w-full bg-white/5"></div>
        </div>

        {/* Health Score */}
        <div className="glass-card p-8 border-secondary/20 bg-secondary/5 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-black text-foreground mb-6">Integrity Score</h3>
            <div className="flex flex-col items-center justify-center py-4">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                  <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                          strokeDasharray="364" strokeDashoffset="3.6" 
                          className="text-secondary drop-shadow-[0_0_8px_rgba(0,229,255,0.5)]" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-foreground">99.1%</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-secondary">Secured</span>
                </div>
              </div>
              <div className="mt-8 space-y-4 w-full">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">Encryption</span>
                  <span className="text-success">Perfect</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">Tamper Attempts</span>
                  <span className="text-foreground">00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-white/5 group hover:border-primary/20 transition-all">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
              <Globe className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Top Region</div>
              <div className="text-lg font-black text-foreground">North America</div>
            </div>
          </div>
          <div className="text-xs font-bold text-muted-foreground leading-relaxed">
            Representing 42% of total authentication requests in the last 24 hours.
          </div>
        </div>

        <div className="glass-card p-6 border-white/5 group hover:border-secondary/20 transition-all">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20">
              <Activity className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Average Latency</div>
              <div className="text-lg font-black text-foreground">14ms</div>
            </div>
          </div>
          <div className="text-xs font-bold text-muted-foreground leading-relaxed">
            Ledger synchronization delay optimized by 15% across global validator nodes.
          </div>
        </div>

        <div className="glass-card p-6 border-error/20 bg-error/5 group hover:border-error/40 transition-all">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-error/10 border border-error/20">
              <AlertTriangle className="w-5 h-5 text-error" />
            </div>
            <div>
              <div className="text-[10px] font-black text-error uppercase tracking-widest">Anomaly Detection</div>
              <div className="text-lg font-black text-foreground">03 Flags</div>
            </div>
          </div>
          <div className="text-xs font-bold text-error leading-relaxed">
            Potential unauthorized scanning activity detected in Node SE-ASIA-4. Monitoring.
          </div>
        </div>
      </div>
    </>
  );
}

