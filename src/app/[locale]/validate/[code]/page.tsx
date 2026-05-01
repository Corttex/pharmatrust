'use client';

import { ShieldCheck, CheckCircle2, Package, Calendar, MapPin, AlertCircle } from 'lucide-react';

export default function ValidationPage({ params }: { params: { code: string } }) {
  // In a real app, we would fetch the data based on params.code (the unique unit hash)
  const isValid = true; // Mock state

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center p-4 sm:p-8 font-inter text-zinc-900 dark:text-white">
      {/* Header / Logo */}
      <div className="w-full max-w-md flex flex-col items-center mb-12">
        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg mb-4">
          <ShieldCheck className="text-white w-7 h-7" />
        </div>
        <h1 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter">
          Pharma<span className="text-blue-600">Trust</span> <span className="font-light">Verify</span>
        </h1>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-2xl shadow-blue-600/10 border border-zinc-100 dark:border-zinc-800 overflow-hidden">
        {/* Validation Result Header */}
        <div className={`p-8 text-center ${isValid ? 'bg-emerald-500' : 'bg-red-500'} text-white`}>
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-black uppercase tracking-tight">Produto Autêntico</h2>
          <p className="text-sm font-medium text-white/80">Verificado via Blockchain em tempo real</p>
        </div>

        <div className="p-8 space-y-8">
          {/* Product Info */}
          <div className="flex gap-4">
            <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center">
              <Package className="w-10 h-10 text-zinc-400" />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-lg font-black text-zinc-900 dark:text-white">Ayus Lean Elite</h3>
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Metabolic Optimizer</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl">
              <p className="text-[10px] font-black text-zinc-500 uppercase mb-1">Lote / Batch</p>
              <p className="text-sm font-bold text-zinc-900 dark:text-white">AY-8821-BR</p>
            </div>
            <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl">
              <p className="text-[10px] font-black text-zinc-500 uppercase mb-1">Data Fabr.</p>
              <p className="text-sm font-bold text-zinc-900 dark:text-white">04 / 2026</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 border border-zinc-100 dark:border-zinc-800 rounded-2xl">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-[10px] font-black text-zinc-500 uppercase">Validade</p>
                <p className="text-sm font-bold text-zinc-900 dark:text-white">Expirável em 04/2028</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 border border-zinc-100 dark:border-zinc-800 rounded-2xl">
              <MapPin className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-[10px] font-black text-zinc-500 uppercase">Origem</p>
                <p className="text-sm font-bold text-zinc-900 dark:text-white">Paraguai Hub — Ayus Lab</p>
              </div>
            </div>
          </div>

          {/* Verification Hash / Blockchain Info */}
          <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800">
             <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Audit Hash</span>
                <span className="text-[10px] font-bold text-blue-600 uppercase">Blockchain Proof</span>
             </div>
             <div className="p-4 bg-zinc-900 text-blue-400 rounded-xl font-mono text-[10px] break-all leading-relaxed border border-blue-900/30">
                0x7f8d9a2b1c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z
             </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-12 text-center space-y-4 max-w-xs">
        <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400">
           <AlertCircle className="w-4 h-4" />
           <span className="text-xs font-bold uppercase tracking-widest">Segurança Garantida</span>
        </div>
        <p className="text-[10px] text-zinc-500 font-medium leading-relaxed">
          Este produto possui serialização unitária. Se os selos estiverem violados ou a hash não coincidir, não utilize o produto e reporte ao fabricante.
        </p>
      </div>
    </div>
  );
}

