'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon';
}

export function Logo({ className, variant = 'full' }: LogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className={cn("w-48 h-12 bg-muted/20 animate-pulse rounded-lg", className)} />;
  }

  const isDark = resolvedTheme === 'dark';
  const logoSrc = isDark ? '/Logo/logo Branca.svg' : '/Logo/Logo Azul.svg';
  const iconSrc = '/Logo/Icon.svg';

  return (
    <Link href="/" className={cn("block transition-all", className)}>
      <img 
        src={variant === 'full' ? logoSrc : iconSrc} 
        alt="METRIX CHAIN™ PharmaTrust" 
        className={cn(
          "w-auto transition-all duration-300",
          variant === 'full' ? "h-10" : "h-12"
        )}
      />
    </Link>
  );
}

