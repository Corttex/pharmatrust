'use client';

import { useState } from 'react';
import { Mail, Lock, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { loginAction } from '@/lib/actions/auth';
import { useRouter, useParams } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const result = await loginAction(formData);

    if (result?.error) {
      if (typeof result.error === 'string') {
        setError(result.error);
      } else {
        setError('Verifique os campos digitados');
      }
      setLoading(false);
    } else if (result?.success) {
      router.push(`/${locale}/dashboard`);
    }
  }

  return (
    <div className="glass-card p-1 border-white/10 shadow-2xl overflow-hidden">
      <div className="p-8">
        <div className="flex items-center gap-2 mb-8 p-3 rounded-xl bg-primary/5 border border-primary/10 w-fit">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">Secure Auth Node</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-error/10 border border-error/20 rounded-xl text-error text-sm font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-error rounded-full animate-pulse"></span>
              {error}
            </div>
          )}
          
          <div className="space-y-2">
            <label className="block text-xs font-black text-muted-foreground uppercase tracking-widest">
              Institutional Email
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <input
                name="email"
                type="email"
                required
                className="block w-full pl-12 pr-4 py-4 bg-muted/30 border border-transparent focus:border-primary/30 rounded-xl focus:ring-0 text-foreground font-medium transition-all"
                placeholder="admin@laboratory.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-black text-muted-foreground uppercase tracking-widest">
              Access Key (Password)
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                <Lock className="w-5 h-5" />
              </div>
              <input
                name="password"
                type="password"
                required
                className="block w-full pl-12 pr-4 py-4 bg-muted/30 border border-transparent focus:border-primary/30 rounded-xl focus:ring-0 text-foreground font-medium transition-all"
                placeholder="••••••••••••"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="h-4 w-4 text-primary border-border rounded focus:ring-primary/20 bg-background" />
              <span className="font-bold text-muted-foreground group-hover:text-foreground transition-colors">Remember device</span>
            </label>
            <a href="#" className="font-bold text-primary hover:text-secondary transition-colors underline-offset-4 hover:underline">
              Access recovery
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-4 px-4 btn-primary text-lg font-black tracking-tight shadow-premium disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                Initialize Session
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>
      
      <div className="px-8 py-4 bg-muted/30 border-t border-border/50 flex justify-between items-center">
        <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">PharmaTrust Security v4.0</span>
        <div className="flex gap-2">
          <div className="w-1 h-1 rounded-full bg-secondary"></div>
          <div className="w-1 h-1 rounded-full bg-secondary"></div>
          <div className="w-1 h-1 rounded-full bg-muted"></div>
        </div>
      </div>
    </div>
  );
}

