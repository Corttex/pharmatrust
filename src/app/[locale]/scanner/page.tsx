'use client';

import React, { useState, useEffect } from 'react';
import { QrCode, ShieldCheck, Camera, X, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ScannerPage() {
  const [scanning, setScanning] = useState(false);
  const [status, setStatus] = useState<'idle' | 'scanning' | 'verifying' | 'success' | 'error'>('idle');

  const startScan = () => {
    setScanning(true);
    setStatus('scanning');
    setTimeout(() => setStatus('verifying'), 3000);
    setTimeout(() => setStatus('success'), 6000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-manrope selection:bg-primary/30 relative flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-premium">
            <ShieldCheck className="text-primary-foreground w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black font-space tracking-tighter">METRIX CHAIN� <span className="text-primary">PharmaTrust</span></h1>
        </div>

        {/* Scanner Window */}
        <div className="w-full aspect-square glass-card border-white/10 relative overflow-hidden mb-8 group">
          {status === 'idle' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                <QrCode className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-black mb-2">Ready to Scan</h2>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest leading-relaxed">
                Position the METRIX CHAIN� Secure QR code within the frame
              </p>
            </div>
          )}

          {status === 'scanning' && (
            <div className="absolute inset-0 bg-black/40">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary shadow-[0_0_15px_rgba(0,102,255,1)] animate-scan"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary animate-pulse">Analyzing Pattern...</p>
              </div>
            </div>
          )}

          {status === 'verifying' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-xs font-black uppercase tracking-[0.2em] text-foreground">Cross-Referencing Ledger</p>
              <div className="mt-6 flex gap-1">
                <div className="w-1 h-1 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1 h-1 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1 h-1 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          )}

          {status === 'success' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-secondary/10">
              <div className="w-20 h-20 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center mb-6 animate-scale-in">
                <ShieldCheck className="w-10 h-10 text-secondary" />
              </div>
              <h2 className="text-2xl font-black text-secondary mb-2">Authentic Product</h2>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-8">Verification ID: PT-992-X81</p>
              <button 
                className="btn-primary w-full py-4 text-xs bg-secondary text-black hover:bg-secondary/90 shadow-[0_0_20px_rgba(0,229,255,0.4)]"
                onClick={() => window.location.href = '/certificate/PT-992-X81'}
              >
                View Digital Twin
              </button>
            </div>
          )}

          {/* Corners for UI feel */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-primary/40 rounded-tl-lg"></div>
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-primary/40 rounded-tr-lg"></div>
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-primary/40 rounded-bl-lg"></div>
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-primary/40 rounded-br-lg"></div>
        </div>

        {/* Action Button */}
        {status === 'idle' && (
          <button 
            onClick={startScan}
            className="w-full flex items-center justify-center gap-3 py-5 btn-primary text-sm font-black uppercase tracking-widest shadow-premium-xl group"
          >
            <Camera className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Initialize Scan
          </button>
        )}

        {status !== 'idle' && status !== 'success' && (
          <button 
            onClick={() => setStatus('idle')}
            className="flex items-center gap-2 text-xs font-black text-muted-foreground uppercase tracking-widest hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
            Cancel Operation
          </button>
        )}

        {/* Trust Badge */}
        <div className="mt-12 flex flex-col items-center gap-4 opacity-50">
          <p className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground">Powered by METRIX CHAIN� Immutable Ledger</p>
          <div className="flex gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

