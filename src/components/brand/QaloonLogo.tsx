'use client';

import Image from 'next/image';
import { cn } from '@/lib/cn';

interface QaloonLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export function QaloonLogo({ size = 'md', showText = true, className }: QaloonLogoProps) {
  const px = size === 'sm' ? 32 : size === 'lg' ? 52 : 40;
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div
        className="relative shrink-0 overflow-hidden rounded-xl border shadow-sm"
        style={{
          width: px,
          height: px,
          borderColor: 'var(--accent-amber-border)',
          backgroundColor: 'var(--bg-well)',
        }}
      >
        <Image
          src="/logo.png"
          alt="Qaloon Academy logo"
          width={px}
          height={px}
          className="h-full w-full object-cover"
          priority
        />
      </div>
      {showText && (
        <div className="min-w-0 leading-tight">
          <div
            className={cn(
              'font-bold tracking-tight truncate',
              size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base'
            )}
            style={{ color: 'var(--ink-primary)' }}
          >
            Qaloon Academy
          </div>
          <div
            className="text-[11px] font-medium truncate"
            style={{ color: 'var(--accent-emerald)' }}
          >
            رواية قالون عن نافع
          </div>
        </div>
      )}
    </div>
  );
}
