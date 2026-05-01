import React from 'react';
import { MessageSquare, Mail, Phone, MapPin, Send, HelpCircle, ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function ContactPage() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black font-space tracking-tighter uppercase">
            Contact <span className="text-primary">Support</span>
          </h1>
          <p className="text-muted-foreground mt-1 font-medium">Get assistance from our specialized pharmaceutical network engineers.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <Card className="lg:col-span-2 p-8 bg-white/[0.02] border-white/5 backdrop-blur-md space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-black font-space tracking-tight">Open a Support Ticket</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Industrial Partner Name" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold focus:border-primary focus:outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Organization ID</label>
                <input 
                  type="text" 
                  placeholder="ORG-XXXXXX" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold focus:border-primary focus:outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Subject</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold focus:border-primary focus:outline-none transition-all appearance-none">
                <option className="bg-background">Technical Node Support</option>
                <option className="bg-background">Compliance & Legal Query</option>
                <option className="bg-background">API Integration Assistance</option>
                <option className="bg-background">Billing & Institutional</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Message Detail</label>
              <textarea 
                rows={5}
                placeholder="Describe the technical requirement or issue in detail..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold focus:border-primary focus:outline-none transition-all resize-none"
              />
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-primary text-primary-foreground font-black text-sm uppercase tracking-widest hover:scale-[1.02] transition-all shadow-premium">
            <Send className="w-4 h-4" />
            Dispatch Ticket
          </button>
        </Card>

        {/* Contact Info */}
        <div className="space-y-6">
          <Card className="p-6 bg-white/[0.02] border-white/5 backdrop-blur-md space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest">Global Offices</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="p-2 rounded-lg bg-white/5 text-primary h-fit">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold font-space uppercase">European HQ</p>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1">Tech Park Frankfurt, Floor 12, Unit 4B, 60311 Frankfurt am Main, Germany</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-2 rounded-lg bg-white/5 text-primary h-fit">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold font-space uppercase">Electronic Mail</p>
                  <p className="text-xs text-muted-foreground mt-1">support@METRIX CHAIN�.com</p>
                  <p className="text-xs text-muted-foreground">partners@METRIX CHAIN�.com</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-emerald-400/10 border-emerald-400/20 space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              <h3 className="text-sm font-black uppercase tracking-widest text-emerald-400">Emergency SLA</h3>
            </div>
            <p className="text-xs text-emerald-400/80 font-bold leading-relaxed">Industrial partners with Diamond SLA have access to 24/7 dedicated line for critical network outages.</p>
            <div className="flex items-center gap-2 pt-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-black font-space text-emerald-400">+49 (0) 800 METRIX CHAIN�</span>
            </div>
          </Card>

          <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
              <HelpCircle className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground font-medium">Looking for quick answers? Check our Help Center.</p>
            <button className="text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:underline">Knowledge Base</button>
          </div>
        </div>
      </div>
    </div>
  );
}

