'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Background Blobs for Dark Mode (Quantum Aesthetic) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full dark:opacity-100 opacity-0 transition-opacity duration-1000"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full dark:opacity-100 opacity-0 transition-opacity duration-1000"></div>
      </div>

      <TopBar />
      <Sidebar />
      
      <main className="lg:ml-64 pt-16 min-h-screen relative z-10">
        <div className="p-4 md:p-8 max-w-[1400px] mx-auto">
          {children}
        </div>
      </main>

      {/* Footer for Dashboard */}
      <footer className="lg:ml-64 border-t border-border bg-muted/30 relative z-10">
        <div className="px-8 py-8 flex flex-col md:flex-row justify-between items-center w-full gap-4">
          <div>
            <span className="font-bold text-primary">METRIX CHAIN™ PharmaTrust</span>
            <p className="text-[10px] text-muted-foreground mt-1">
              © 2024 - 2026 METRIX CHAIN™ PharmaTrust. Immutable Integrity. Powered by METRIX CHAIN™.
            </p>
          </div>
          <div className="flex gap-6 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Compliance</a>
            <a href="#" className="hover:text-primary transition-colors">Audit Node</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

