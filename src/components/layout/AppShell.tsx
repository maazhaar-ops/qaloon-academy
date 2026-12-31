'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookMarked,
  BookOpen,
  Compass,
  Eye,
  EyeOff,
  Flame,
  GraduationCap,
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
import { cn } from '@/lib/cn';

const DESKTOP_NAV = [
  { href: '/', label: 'Course Path', subtitle: '9 Units · 28 Lessons', icon: GraduationCap },
  { href: '/guide', label: 'Biographies & Guide', subtitle: 'Nafi\', Qaloon & 15 Chapters', icon: BookOpen },
  { href: '/crash-course', label: 'Crash Course', subtitle: 'Usul & Tahrirat Simulator', icon: Zap },
  { href: '/farsh', label: '114-Surah Farsh', subtitle: '1,459 Words · Madani I', icon: Layers },
  { href: '/matn', label: 'Qaloon Matn', subtitle: '145 Shatibiyyah Abyat', icon: ScrollText },
  { href: '/practice', label: 'Practice Hub', subtitle: 'SRS · Drills · Tahrirat', icon: Sparkles },
  { href: '/profile', label: 'Profile & Sync', subtitle: 'Progress · Preferences', icon: User },
];

const MOBILE_NAV = [
  { href: '/', label: 'Course', icon: GraduationCap },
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

  if (isImmersive) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)' }}>
        {children}
        <QaloonQuickRefDrawer />
        <AcademyShakeFix />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Desktop Left Sidebar */}
      <aside
        className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="px-4 py-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <Link href="/" className="block">
            <QaloonLogo size="md" />
          </Link>
          <div
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-semibold"
            style={{
              backgroundColor: 'var(--accent-emerald-soft)',
              color: 'var(--accent-emerald)',
            }}
          >
            <BookMarked className="h-3 w-3" />
            Tariq al-Shatibiyyah Only
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1" aria-label="Primary navigation">
          {DESKTOP_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all'
                )}
                style={{
                  backgroundColor: active ? 'var(--accent-emerald-soft)' : 'transparent',
                  color: active ? 'var(--accent-emerald)' : 'var(--ink-secondary)',
                  border: active
                    ? '1px solid var(--accent-emerald-border)'
                    : '1px solid transparent',
                }}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight truncate">{item.label}</div>
                  <div className="text-[10.5px] opacity-75 truncate">{item.subtitle}</div>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            type="button"
            onClick={() => setQuickRefOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-well)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            <Compass className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} />
            Quick Ref & Symbols
          </button>
          <InstallAppPrompt />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Sticky Top Bar */}
        <header
          className="sticky top-0 z-30 border-b backdrop-blur-md"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--bg-surface) 90%, transparent)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:px-6">
            <div className="flex items-center gap-2 lg:hidden shrink-0">
              <Link href="/" className="sm:hidden shrink-0" aria-label="Qaloon Academy Home">
                <QaloonLogo size="sm" showText={false} />
              </Link>
              <Link href="/" className="hidden sm:block shrink-0">
                <QaloonLogo size="sm" />
              </Link>
            </div>

            {/* Global Scholarly View / Primary Only Toggle */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={toggleScholarlyMode}
                title="Toggle inline [secondary faces] and scholarly footnotes across the app"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor:
                    scholarlyMode === 'full'
                      ? 'var(--bracket-bg)'
                      : 'var(--accent-emerald-soft)',
                  borderColor:
                    scholarlyMode === 'full'
                      ? 'var(--bracket-border)'
                      : 'var(--accent-emerald-border)',
                  color:
                    scholarlyMode === 'full'
                      ? 'var(--bracket-ink)'
                      : 'var(--accent-emerald)',
                }}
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
                    <span className="hidden sm:inline">Primary Muqaddam Only</span>
                    <span className="sm:hidden">Primary</span>
                  </>
                )}
              </button>
            </div>

            {/* Right Controls: Streak, XP, Quick Ref, Profile (mobile), Theme */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div
                className="hidden sm:inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold"
                style={{ backgroundColor: 'var(--bg-well)', color: 'var(--accent-amber)' }}
                title="Current study streak"
              >
                <Flame className="h-3.5 w-3.5" />
                {streakDays}d
              </div>
              <div
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold"
                style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
                title="Total XP earned"
              >
                {xp} XP
              </div>

              <button
                type="button"
                onClick={() => setQuickRefOpen(true)}
                className="lg:hidden rounded-lg p-2 cursor-pointer"
                style={{ backgroundColor: 'var(--bg-well)', color: 'var(--accent-emerald)' }}
                aria-label="Open Qaloon Quick Reference"
              >
                <Compass className="h-4 w-4" />
              </button>

              <Link
                href="/matn"
                className="lg:hidden rounded-lg p-2"
                style={{ backgroundColor: 'var(--bg-well)', color: 'var(--ink-secondary)' }}
                aria-label="Qaloon Matn"
              >
                <ScrollText className="h-4 w-4" />
              </Link>

              <Link
                href="/profile"
                className="lg:hidden rounded-lg p-2"
                style={{ backgroundColor: 'var(--bg-well)', color: 'var(--ink-secondary)' }}
                aria-label="Profile & Settings"
              >
                <User className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-lg p-2 cursor-pointer"
                style={{ backgroundColor: 'var(--bg-well)', color: 'var(--ink-secondary)' }}
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Page Main */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-3.5 py-5 sm:px-6 sm:py-7 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 inset-x-0 z-30 border-t lg:hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="grid grid-cols-5 h-16">
          {MOBILE_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-center gap-0.5 text-[10.5px] font-semibold"
                style={{
                  color: active ? 'var(--accent-emerald)' : 'var(--ink-muted)',
                }}
              >
                <Icon className="h-5 w-5" />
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
