import { ShieldCheck } from 'lucide-react';
import { Link } from '@/i18n/routing';
import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full dark:opacity-100 opacity-30"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary/10 blur-[120px] rounded-full dark:opacity-100 opacity-30"></div>
      </div>

      <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-3xl shadow-premium mb-8 group transition-transform hover:scale-105">
          <ShieldCheck className="text-primary-foreground w-12 h-12" />
        </div>
        <h2 className="text-4xl font-black font-space text-foreground tracking-tighter">
          Sathya <span className="text-primary">PharmaTrust</span>
        </h2>
        <p className="mt-3 text-sm text-muted-foreground font-bold uppercase tracking-[0.2em]">
          Immutable Integrity Protocol
        </p>
      </div>

      <div className="mt-10 relative z-10 sm:mx-auto sm:w-full sm:max-w-lg">
        <div className="px-4">
          <LoginForm />
        </div>

        <div className="mt-8 text-center">
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Verify your node&apos;s identity to access the ledger.</p>
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
            Don&apos;t have an enterprise node? <Link href="/" className="text-primary hover:text-secondary transition-colors underline-offset-4 hover:underline">Request Node Demo</Link>
          </p>
        </div>
      </div>

      {/* Security Badge */}
      <div className="absolute bottom-8 left-0 right-0 text-center z-10">
        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.3em] opacity-50">
          Military Grade AES-256 Encryption Enabled
        </p>
      </div>
    </div>
  );
}
