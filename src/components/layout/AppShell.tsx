'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Compass,
  Eye,
  EyeOff,
  Flame,
  KeyRound,
  Layers,
  Moon,
  ScrollText,
  Sparkles,
  Sun,
  User,
  Zap,
} from 'lucide-react';
import { useCourseStore } from '@/store/use-course-store';
import { QaloonLogo } from '@/components/brand/QaloonLogo';
import { QaloonQuickRefDrawer } from '@/components/aids/QaloonQuickRefDrawer';
import { AcademyShakeFix } from '@/components/shakefix/AcademyShakeFix';
import { InstallAppPrompt } from '@/components/pwa/InstallAppPrompt';

const DESKTOP_NAV = [
  { href: '/', label: 'Course Path', icon: Compass },
  { href: '/guide', label: 'Biographies & Guide', icon: BookOpen },
  { href: '/crash-course', label: 'Crash Course', icon: Zap },
  { href: '/farsh', label: '114-Surah Farsh', icon: Layers },
  { href: '/matn', label: 'Qaloon Matn', icon: ScrollText },
  { href: '/practice', label: 'Practice Hub', icon: Sparkles },
  { href: '/profile', label: 'Profile', icon: User },
];

const MOBILE_NAV = [
  { href: '/', label: 'Course', icon: Compass },
  { href: '/guide', label: 'Guide', icon: BookOpen },
  { href: '/crash-course', label: 'Crash', icon: Zap },
  { href: '/farsh', label: 'Farsh', icon: Layers },
  { href: '/practice', label: 'Practice', icon: Sparkles },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const theme = useCourseStore((s) => s.theme);
  const toggleTheme = useCourseStore((s) => s.toggleTheme);
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  const toggleScholarlyMode = useCourseStore((s) => s.toggleScholarlyMode);
  const xp = useCourseStore((s) => s.xp);
  const streakDays = useCourseStore((s) => s.streakDays);
  const setQuickRefOpen = useCourseStore((s) => s.setQuickRefOpen);

  const isImmersive = pathname.startsWith('/lesson/') || pathname.startsWith('/quiz/');

  const isActive = (href: string) => {
    if (href === '/')
      return pathname === '/' || pathname.startsWith('/lesson/') || pathname.startsWith('/quiz/');
    return pathname.startsWith(href);
  };

  if (isImmersive) {
    return (
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
        {children}
        <QaloonQuickRefDrawer />
        <AcademyShakeFix />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Desktop Left Sidebar — Sibling Cleanliness */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:flex">
        <div className="border-b border-[var(--border-subtle)] px-5 py-4">
          <Link href="/" className="block">
            <QaloonLogo size="md" />
          </Link>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Primary navigation">
          {DESKTOP_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-well)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-[var(--border-subtle)] p-3">
          <button
            type="button"
            onClick={() => setQuickRefOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-3 py-2.5 text-xs font-bold text-[var(--accent-amber)] transition hover:brightness-95 cursor-pointer"
          >
            <KeyRound className="h-4 w-4" />
            <span>Quick Ref &amp; Symbols</span>
          </button>

          <div className="flex items-center justify-between rounded-xl bg-[var(--bg-well)] px-3 py-2 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-[var(--accent-amber)]">
              <Flame className="h-4 w-4" />
              <span>{streakDays}d</span>
            </div>
            <div className="flex items-center gap-1 font-bold text-[var(--accent-emerald)]">
              <Zap className="h-4 w-4" />
              <span>{xp} XP</span>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="rounded-lg p-1 text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
          <InstallAppPrompt />
        </div>
      </aside>

      {/* Main Column */}
      <div className="lg:pl-64">
        {/* Compact Calm Top Bar */}
        <header className="sticky top-0 z-20 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 backdrop-blur-md">
          <div className="mx-auto flex h-13 max-w-4xl items-center justify-between gap-2 px-4">
            {/* Mobile Brand / Desktop Subtle Path Title */}
            <Link href="/" className="flex items-center gap-2 lg:hidden shrink-0">
              <QaloonLogo size="sm" showText={false} />
              <span className="hidden text-sm font-extrabold tracking-tight sm:inline">
                Qaloon Academy
              </span>
            </Link>

            <div className="hidden text-xs font-medium text-[var(--ink-muted)] lg:block">
              Tariq al-Shatibiyyah · Al-Muqaddam fi al-Ada&apos;
            </div>

            {/* Right Utility Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleScholarlyMode}
                title="Toggle inline [secondary faces] and scholarly footnotes across the app"
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  scholarlyMode === 'full'
                    ? 'border-[var(--bracket-border)] bg-[var(--bracket-bg)] text-[var(--bracket-ink)]'
                    : 'border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]'
                }`}
              >
                {scholarlyMode === 'full' ? (
                  <>
                    <Eye className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">Full Scholarly View</span>
                    <span className="sm:hidden">[Brackets]</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">Primary Only</span>
                    <span className="sm:hidden">Primary</span>
                  </>
                )}
              </button>

              <div className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[var(--accent-emerald-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-emerald)] lg:hidden">
                <Zap className="h-3 w-3" />
                <span>{xp}</span>
              </div>

              <button
                type="button"
                onClick={() => setQuickRefOpen(true)}
                aria-label="Open Qaloon Quick Reference"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-well)] cursor-pointer lg:hidden"
              >
                <KeyRound className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
              </button>

              <Link
                href="/matn"
                aria-label="Qaloon Matn"
                className="rounded-full p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--bg-well)] lg:hidden"
              >
                <ScrollText className="h-4 w-4" />
              </Link>

              <Link
                href="/profile"
                aria-label="Profile & Settings"
                className={`rounded-full p-1.5 lg:hidden ${
                  pathname.startsWith('/profile')
                    ? 'bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-well)]'
                }`}
              >
                <User className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                className="rounded-full p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--bg-well)] cursor-pointer lg:hidden"
              >
                {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-4 py-6 pb-24 lg:pb-12">{children}</main>
      </div>

      {/* Mobile 5-Tab Bottom Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 px-1 py-1.5">
          {MOBILE_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition ${
                  active ? 'text-[var(--accent-emerald)]' : 'text-[var(--ink-muted)]'
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? 'stroke-[2.4]' : ''}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <QaloonQuickRefDrawer />
      <AcademyShakeFix />
    </div>
  );
}
