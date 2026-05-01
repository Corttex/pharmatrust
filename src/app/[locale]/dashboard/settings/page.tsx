'use client';

import React from 'react';
import { 
  Settings, 
  User, 
  Shield, 
  Database, 
  Bell, 
  Globe, 
  Key, 
  Save,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-primary uppercase tracking-[0.2em]">
            <Settings className="w-4 h-4" />
            <span>Node Configuration</span>
          </div>
          <h1 className="text-4xl font-black font-space text-foreground tracking-tighter">
            Portal Settings
          </h1>
          <p className="text-sm font-medium text-muted-foreground mt-2">
            Configure your PharmaTrust Node, API endpoints, and authentication protocols.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl btn-primary text-xs font-black uppercase tracking-tight shadow-premium group">
            <Save className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Save Changes
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Navigation Sidebar (Local) */}
        <div className="xl:col-span-1 space-y-2">
          {[
            { label: 'General Info', icon: User, active: true },
            { label: 'Security & Auth', icon: Shield },
            { label: 'API Management', icon: Key },
            { label: 'Ledger Settings', icon: Database },
            { label: 'Notifications', icon: Bell },
            { label: 'Global Node', icon: Globe },
          ].map((item, i) => (
            <button 
              key={i}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all group",
                item.active 
                  ? "bg-primary/10 text-primary border border-primary/20 shadow-lg shadow-primary/5" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground border border-transparent"
              )}
            >
              <item.icon className={cn("w-5 h-5", item.active ? "text-primary" : "group-hover:text-primary transition-colors")} />
              {item.label}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="xl:col-span-3 space-y-8">
          {/* Tenant Config */}
          <div className="glass-card border-white/5 p-8">
            <h3 className="text-xl font-black text-foreground font-space mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Tenant Identity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Organization Name</label>
                <input 
                  type="text" 
                  defaultValue="Ayus Pharmaceutical Group" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-foreground focus:border-primary/30 focus:ring-0 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Industry Node ID</label>
                <input 
                  type="text" 
                  readOnly 
                  defaultValue="NODE-7741-B821-X" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-mono text-primary focus:ring-0 transition-all cursor-not-allowed opacity-70"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Primary Blockchain API Endpoint</label>
                <input 
                  type="text" 
                  defaultValue="https://ledger.pharmatrust.io/api/v1/node-7741" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-foreground focus:border-primary/30 focus:ring-0 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Security Protocols */}
          <div className="glass-card border-white/5 p-8">
            <h3 className="text-xl font-black text-foreground font-space mb-6 flex items-center gap-2">
              <Key className="w-5 h-5 text-secondary" />
              Security Protocol
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl group hover:border-secondary/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-foreground">Multi-Factor Authentication</div>
                    <div className="text-xs text-muted-foreground">Enforce biometric or hardware token verification for all admin logins.</div>
                  </div>
                </div>
                <div className="w-12 h-6 bg-secondary rounded-full relative cursor-pointer shadow-lg shadow-secondary/20">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl group hover:border-error/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-error/10 border border-error/20">
                    <AlertCircle className="w-5 h-5 text-error" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-foreground">Legacy API Access</div>
                    <div className="text-xs text-muted-foreground">Allow non-cryptographic requests for legacy ERP integrations (Not Recommended).</div>
                  </div>
                </div>
                <div className="w-12 h-6 bg-white/10 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-muted-foreground rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="p-8 border-2 border-dashed border-error/20 rounded-[2.5rem] bg-error/5">
            <h4 className="text-sm font-black text-error uppercase tracking-[0.2em] mb-2">Danger Zone</h4>
            <p className="text-xs text-muted-foreground mb-6">Irreversible actions that affect the entire PharmaTrust Node and its ledger data.</p>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 rounded-xl bg-error/10 text-error text-xs font-black uppercase tracking-tight border border-error/20 hover:bg-error hover:text-white transition-all">
                Reset Node Keys
              </button>
              <button className="px-6 py-3 rounded-xl bg-error text-white text-xs font-black uppercase tracking-tight hover:bg-red-700 transition-all shadow-xl shadow-error/20">
                Purge Cache Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

