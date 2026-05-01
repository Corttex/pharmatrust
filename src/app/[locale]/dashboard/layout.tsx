import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 overflow-hidden flex flex-col">
      {/* Background Blobs for Dark Mode (Quantum Aesthetic) - Restored as user liked this style better */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[80px] rounded-full dark:opacity-100 opacity-0 transition-opacity duration-1000"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 blur-[80px] rounded-full dark:opacity-100 opacity-0 transition-opacity duration-1000"></div>
      </div>

      <div className="flex flex-1 overflow-hidden relative z-10">
        <Sidebar />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar />
          
          <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
            <div className="max-w-[1400px] mx-auto">
              {children}
            </div>
            
            {/* Footer for Dashboard */}
            <footer className="mt-20 border-t border-white/5 bg-white/5 rounded-3xl backdrop-blur-md">
              <div className="px-8 py-8 flex flex-col md:flex-row justify-between items-center w-full gap-4">
                <div>
                  <span className="font-bold text-primary">METRIX CHAIN� PharmaTrust</span>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    © 2024 - 2026 METRIX CHAIN� PharmaTrust. All rights reserved. Secured by METRIX CHAIN�.
                  </p>
                </div>
                <div className="flex gap-6 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                  <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                  <a href="#" className="hover:text-primary transition-colors">Compliance</a>
                  <a href="#" className="hover:text-primary transition-colors">Audit Node</a>
                </div>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}

