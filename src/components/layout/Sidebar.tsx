'use client';

import React, { ComponentProps } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Printer, 
  Settings, 
  ShieldCheck,
  PlusCircle,
  ChevronRight,
  LogOut,
  QrCode,
  Network,
  BarChart3,
  ShieldAlert,
  Globe,
  Lock,
  FileText,
  UserCheck
} from 'lucide-react';
import { Link, usePathname } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

export function Sidebar() {
  const pathname = usePathname();
  const t = useTranslations('Sidebar');

  const mainItems = [
    { icon: LayoutDashboard, label: t('dashboard'), href: '/dashboard' },
    { icon: Package, label: t('batches'), href: '/dashboard/batches' },
    { icon: QrCode, label: t('units'), href: '/dashboard/units' },
    { icon: BarChart3, label: t('analytics'), href: '/dashboard/analytics' },
  ] as const;

  const protocolItems = [
    { icon: Network, label: t('nodes'), href: '/dashboard/nodes' },
    { icon: UserCheck, label: t('validators'), href: '/dashboard/validators' },
    { icon: Globe, label: t('governance'), href: '/dashboard/governance' },
    { icon: Lock, label: t('security'), href: '/dashboard/security' },
    { icon: Package, label: t('ecosystem'), href: '/dashboard/ecosystem' },
  ] as const;

  const resourceItems = [
    { icon: Printer, label: t('devPortal'), href: '/dashboard/dev-portal' },
    { icon: PlusCircle, label: t('contact'), href: '/dashboard/contact' },
  ] as const;

  return (
    <aside className="w-72 h-screen flex flex-col bg-background/50 backdrop-blur-lg border-r border-white/5 transition-all z-40">
      {/* Brand Section */}
      <div className="p-8 h-24 flex items-center gap-3 border-b border-white/5">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-premium group-hover:scale-110 transition-transform">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-black tracking-tighter text-white uppercase leading-none">
            Sathya
          </span>
          <span className="text-[10px] font-black tracking-[0.3em] text-primary uppercase mt-1">
            PharmaTrust
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-8 custom-scrollbar">
        {/* Command Center */}
        <div>
          <p className="px-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">{t('commandCenter')}</p>
          <div className="space-y-1">
            {mainItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/20 shadow-lg shadow-primary/5" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "group-hover:text-primary transition-colors")} />
                    <span className="text-sm font-bold tracking-tight">{item.label}</span>
                  </div>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Global Protocol */}
        <div>
          <p className="px-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">{t('protocol')}</p>
          <div className="space-y-1">
            {protocolItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href as any}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/20 shadow-lg shadow-primary/5" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "group-hover:text-primary transition-colors")} />
                    <span className="text-sm font-bold tracking-tight">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Compliance */}
        <div>
          <p className="px-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">{t('compliance')}</p>
          <div className="space-y-1">
            <Link href="/privacy" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-white/5 hover:text-foreground transition-all">
              <Lock className="w-5 h-5" />
              <span>{t('privacy')}</span>
            </Link>
            <Link href="/terms" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-white/5 hover:text-foreground transition-all">
              <ShieldAlert className="w-5 h-5" />
              <span>{t('terms')}</span>
            </Link>
            <Link href="/sla" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-white/5 hover:text-foreground transition-all">
              <FileText className="w-5 h-5" />
              <span>{t('sla')}</span>
            </Link>
          </div>
        </div>

        {/* Resources */}
        <div>
          <p className="px-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">{t('resources')}</p>
          <div className="space-y-1">
            {resourceItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href as any}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/20" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "group-hover:text-primary transition-colors")} />
                    <span className="text-sm font-bold tracking-tight">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Footer Section */}
      <div className="p-6 border-t border-white/5 bg-black/20">
        <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white/5 text-muted-foreground hover:text-white hover:bg-white/10 transition-all group">
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold tracking-tight">{t('logout')}</span>
        </button>
        <div className="mt-4 text-center">
          <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em]">© 2024 - 2026 Sathya PharmaTrust</p>
        </div>
      </div>
    </aside>
  );
}
