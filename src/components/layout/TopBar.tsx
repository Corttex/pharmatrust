'use client';

import React from 'react';
import { Search, Bell, User, Command, Globe } from 'lucide-react';
import { ThemeSwitcher } from '../ThemeSwitcher';

export function TopBar() {
  return (
    <header className="h-24 bg-background/50 backdrop-blur-md border-b border-white/5 px-8 flex items-center justify-between z-10 transition-all">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          </div>
          <input 
            type="text" 
            placeholder="Search Protocol, Serial or Hash... (Cmd + K)" 
            className="w-full bg-white/5 border border-transparent focus:border-primary/30 rounded-2xl pl-12 pr-12 py-3 text-sm font-medium transition-all focus:ring-0 text-foreground"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <kbd className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg border border-white/10 bg-white/5 text-[10px] font-black text-muted-foreground uppercase">
              <Command className="w-2.5 h-2.5" /> K
            </kbd>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Node Info */}
        <div className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
          <Globe className="w-4 h-4 text-muted-foreground" />
          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Node PT-AYUS-8821</span>
        </div>

        {/* Theme Toggle */}
        <ThemeSwitcher />

        {/* Notifications */}
        <button className="p-3 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group relative">
          <Bell className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          <span className="absolute top-3 right-3 w-2 h-2 bg-error rounded-full border-2 border-background"></span>
        </button>

        <div className="h-10 w-[1px] bg-white/10 mx-2"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-black text-foreground tracking-tight leading-none">Admin Master</div>
            <div className="text-[10px] font-bold text-primary uppercase tracking-widest mt-1.5">SaaS Owner</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent p-0.5 shadow-premium">
            <div className="w-full h-full rounded-[14px] bg-background flex items-center justify-center overflow-hidden">
              <User className="w-6 h-6 text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

