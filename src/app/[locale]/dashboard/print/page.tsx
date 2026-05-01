'use client';

import { Printer, Upload, FileText, Move, Download, Shield } from 'lucide-react';

export default function PrintAutomationPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">Automação Gráfica</h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium">Prepare seus arquivos de impressão com dados variáveis em segundos.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Step 1: Upload & Mapping */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border-2 border-dashed border-zinc-200 dark:border-zinc-800 p-12 text-center group hover:border-blue-500 transition-all cursor-pointer">
            <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
               <Upload className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Upload da Arte (PDF/AI)</h3>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto mt-2">Arraste sua faca de corte ou arte final aqui para iniciar o mapeamento dos códigos.</p>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 p-8 shadow-sm">
             <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                   <Move className="w-5 h-5 text-blue-600" />
                   Mapeamento de Campos
                </h3>
                <span className="text-[10px] font-black uppercase bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full text-zinc-500">Preview Mode</span>
             </div>

             <div className="aspect-video bg-zinc-100 dark:bg-zinc-800 rounded-2xl relative overflow-hidden flex items-center justify-center border border-zinc-200 dark:border-zinc-700">
                <p className="text-zinc-400 font-bold text-sm">Visualize a arte e arraste os campos variáveis</p>
                
                {/* Mock Mapping Elements */}
                <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-blue-600 bg-blue-600/10 rounded-lg flex flex-col items-center justify-center cursor-move shadow-lg">
                   <Shield className="w-6 h-6 text-blue-600 mb-2" />
                   <span className="text-[10px] font-black text-blue-600 uppercase">QR Code Pos</span>
                </div>

                <div className="absolute bottom-1/4 right-1/3 w-48 h-12 border-2 border-emerald-600 bg-emerald-600/10 rounded-lg flex items-center justify-center gap-2 cursor-move shadow-lg">
                   <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">HASH: XXXX-XXXX</span>
                </div>
             </div>
          </div>
        </div>

        {/* Step 2: Generation Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 p-8 shadow-sm">
             <h3 className="font-bold text-zinc-900 dark:text-white mb-6">Configuração de Saída</h3>
             
             <div className="space-y-6">
                <div>
                   <label className="block text-xs font-black text-zinc-500 uppercase tracking-widest mb-3">Lote de Dados</label>
                   <select className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 text-sm font-bold text-zinc-900 dark:text-white">
                      <option>BATCH-8821 (Ayus Lean)</option>
                      <option>BATCH-8822 (DNA+ Elite)</option>
                   </select>
                </div>

                <div className="space-y-3">
                   <label className="block text-xs font-black text-zinc-500 uppercase tracking-widest mb-3">Camadas Especiais</label>
                   <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                      <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Verniz Localizado</span>
                      <input type="checkbox" checked className="w-5 h-5 accent-blue-600" />
                   </div>
                   <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                      <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Hot Stamping</span>
                      <input type="checkbox" className="w-5 h-5 accent-blue-600" />
                   </div>
                </div>

                <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800">
                   <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-zinc-500 uppercase">Total de Páginas</span>
                      <span className="text-sm font-black text-zinc-900 dark:text-white">50,000</span>
                   </div>
                   <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-bold text-zinc-500 uppercase">Tamanho Estimado</span>
                      <span className="text-sm font-black text-zinc-900 dark:text-white">1.2 GB</span>
                   </div>

                   <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-sm hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2 mb-4">
                      <Printer className="w-5 h-5" />
                      GERAR ARQUIVO DE IMPRESSÃO
                   </button>
                   
                   <button className="w-full py-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-2xl font-black text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2">
                      <Download className="w-5 h-5" />
                      Baixar Amostra (Proof)
                   </button>
                </div>
             </div>
          </div>

          <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
             <div className="relative z-10">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                   <FileText className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2">Segurança de Arquivo</h4>
                <p className="text-xs text-blue-100 leading-relaxed">
                   Os arquivos gerados são otimizados para RIPs profissionais (Esko/Kodak) e contêm metadados de auditoria embutidos.
                </p>
             </div>
             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

