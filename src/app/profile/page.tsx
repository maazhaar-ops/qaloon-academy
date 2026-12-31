'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Download,
  ExternalLink,
  LogOut,
  RotateCcw,
  SlidersHorizontal,
  Upload,
} from 'lucide-react';
import { ALL_LESSONS, COURSE_UNITS } from '@/data/curriculum';
import { useCourseStore } from '@/store/use-course-store';
import { useAcademyAuth } from '@/components/providers/AcademyProvider';

export default function ProfilePage() {
  const {
    user,
    authLoading,
    syncStatus,
    authError,
    standaloneUrl,
    signInWithGoogle,
    signOut,
  } = useAcademyAuth();

  const completedLessonIds = useCourseStore((s) => s.completedLessonIds);
  const unitQuizBestScores = useCourseStore((s) => s.unitQuizBestScores);
  const xp = useCourseStore((s) => s.xp);
  const streakDays = useCourseStore((s) => s.streakDays);
  const dailyGoalXp = useCourseStore((s) => s.dailyGoalXp);
  const bookmarkedBaytIds = useCourseStore((s) => s.bookmarkedBaytIds);
  const bookmarkedFarshIds = useCourseStore((s) => s.bookmarkedFarshIds);
  const theme = useCourseStore((s) => s.theme);
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  const verseNumbering = useCourseStore((s) => s.verseNumbering);
  const showArabicSharh = useCourseStore((s) => s.showArabicSharh);
  const showTransliteration = useCourseStore((s) => s.showTransliteration);
  const arabicFontScale = useCourseStore((s) => s.arabicFontScale);

  const setTheme = useCourseStore((s) => s.setTheme);
  const setScholarlyMode = useCourseStore((s) => s.setScholarlyMode);
  const setVerseNumbering = useCourseStore((s) => s.setVerseNumbering);
  const setShowArabicSharh = useCourseStore((s) => s.setShowArabicSharh);
  const setShowTransliteration = useCourseStore((s) => s.setShowTransliteration);
  const setArabicFontScale = useCourseStore((s) => s.setArabicFontScale);
  const setDailyGoalXp = useCourseStore((s) => s.setDailyGoalXp);
  const getSnapshot = useCourseStore((s) => s.getSnapshot);
  const importSnapshotJson = useCourseStore((s) => s.importSnapshotJson);
  const resetLocalProgress = useCourseStore((s) => s.resetLocalProgress);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setActiveContext({ page: 'profile' });
  }, [setActiveContext]);

  const masteredUnits = COURSE_UNITS.filter(
    (u) => (unitQuizBestScores[u.id] ?? 0) >= 80
  ).length;

  function handleExport() {
    const snap = getSnapshot();
    const blob = new Blob([JSON.stringify(snap, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qaloon-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Progress backup downloaded.');
  }

  function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importSnapshotJson(String(reader.result ?? ''));
      setStatusMessage(res.ok ? 'Progress merged successfully!' : res.error ?? 'Import failed.');
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
          Progress &amp; Display Settings
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink-primary)]">
          Learner Profile
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
          Study progress saves automatically on this device—sign in optionally with Google to sync across devices.
        </p>
      </header>

      {/* Clean Unified Stats Strip */}
      <section className="academy-card grid grid-cols-2 divide-y sm:grid-cols-4 sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] overflow-hidden rounded-2xl">
        {[
          { label: 'Lessons', value: `${completedLessonIds.length}/${ALL_LESSONS.length}` },
          { label: 'Units Mastered', value: `${masteredUnits}/${COURSE_UNITS.length}` },
          { label: 'XP · Streak', value: `${xp} XP · ${streakDays}d` },
          { label: 'Saved Items', value: `${bookmarkedBaytIds.length + bookmarkedFarshIds.length}` },
        ].map((stat) => (
          <div key={stat.label} className="p-4">
            <div className="text-[11px] font-semibold text-[var(--ink-muted)]">{stat.label}</div>
            <div className="mt-0.5 text-lg font-extrabold text-[var(--ink-primary)]">
              {stat.value}
            </div>
          </div>
        ))}
      </section>

      {/* Account Sync Card */}
      <section className="academy-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                user
                  ? 'bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]'
                  : 'bg-[var(--bg-well)] text-[var(--ink-muted)]'
              }`}
            >
              {user ? <Cloud className="h-5 w-5" /> : <CloudOff className="h-5 w-5" />}
            </div>
            <div>
              <h2 className="text-sm font-bold text-[var(--ink-primary)]">
                {user ? user.displayName || user.email || 'Signed-in Learner' : 'Cross-Device Sync'}
              </h2>
              <p className="text-xs text-[var(--ink-secondary)]">
                {authLoading
                  ? 'Checking account status...'
                  : user
                    ? `${user.email ?? ''} · ${syncStatus === 'syncing' ? 'Syncing...' : syncStatus === 'error' ? 'Sync error' : 'Synced'}`
                    : 'Sign in with Google to back up lessons, quizzes, flashcards, and bookmarks.'}
              </p>
            </div>
          </div>

          {user ? (
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3.5 py-2 text-xs font-bold text-[var(--ink-primary)] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-emerald)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--accent-emerald-hover)] cursor-pointer"
            >
              Sign in with Google
            </button>
          )}
        </div>

        {authError && (
          <div
            role="alert"
            className="rounded-xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] p-3 text-xs space-y-1.5 text-[var(--ink-primary)]"
          >
            <p>{authError}</p>
            {standaloneUrl && (
              <a
                href={standaloneUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[var(--accent-emerald)] underline"
              >
                Open in standalone browser tab <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        )}
      </section>

      {/* Preferences */}
      <section className="academy-card rounded-2xl p-5 space-y-5">
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3">
          <SlidersHorizontal className="h-4 w-4 text-[var(--accent-emerald)]" />
          <h2 className="text-sm font-bold text-[var(--ink-primary)]">
            Reading &amp; Scholarly Preferences
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <div className="font-bold text-[var(--ink-primary)]">Scholarly Annotations</div>
            <div className="inline-flex w-full rounded-xl bg-[var(--bg-well)] p-1">
              {[
                { id: 'full' as const, label: 'Full ([Brackets] + Notes)' },
                { id: 'primary_only' as const, label: 'Primary Only' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScholarlyMode(opt.id)}
                  className={`flex-1 rounded-lg py-1.5 font-bold transition cursor-pointer ${
                    scholarlyMode === opt.id
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold text-[var(--ink-primary)]">Default Verse Numbering</div>
            <div className="inline-flex w-full rounded-xl bg-[var(--bg-well)] p-1">
              {[
                { id: 'kufi' as const, label: 'Kufi (6,236)' },
                { id: 'madani1' as const, label: 'Madani I (6,214)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVerseNumbering(opt.id)}
                  className={`flex-1 rounded-lg py-1.5 font-bold transition cursor-pointer ${
                    verseNumbering === opt.id
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold text-[var(--ink-primary)]">Theme</div>
            <div className="inline-flex w-full rounded-xl bg-[var(--bg-well)] p-1">
              {[
                { id: 'light' as const, label: 'Warm Parchment' },
                { id: 'dark' as const, label: 'Deep Slate' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  className={`flex-1 rounded-lg py-1.5 font-bold transition cursor-pointer ${
                    theme === opt.id
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold text-[var(--ink-primary)]">Arabic Script Size</div>
            <div className="inline-flex w-full rounded-xl bg-[var(--bg-well)] p-1">
              {(['md', 'lg', 'xl'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setArabicFontScale(sz)}
                  className={`flex-1 rounded-lg py-1.5 font-bold uppercase transition cursor-pointer ${
                    arabicFontScale === sz
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold text-[var(--ink-primary)]">Daily XP Goal ({dailyGoalXp} XP)</div>
            <div className="inline-flex w-full rounded-xl bg-[var(--bg-well)] p-1">
              {[30, 50, 100, 150].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setDailyGoalXp(g)}
                  className={`flex-1 rounded-lg py-1.5 font-bold transition cursor-pointer ${
                    dailyGoalXp === g
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-center justify-between cursor-pointer py-1">
              <span className="font-semibold text-[var(--ink-primary)]">
                Show Pronunciation Transliteration
              </span>
              <input
                type="checkbox"
                checked={showTransliteration}
                onChange={(e) => setShowTransliteration(e.target.checked)}
                className="accent-[var(--accent-emerald)]"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer py-1">
              <span className="font-semibold text-[var(--ink-primary)]">
                Expand Arabic Sharh by Default
              </span>
              <input
                type="checkbox"
                checked={showArabicSharh}
                onChange={(e) => setShowArabicSharh(e.target.checked)}
                className="accent-[var(--accent-emerald)]"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Backup & Local Data */}
      <section className="academy-card rounded-2xl p-5 space-y-3">
        <h2 className="text-sm font-bold text-[var(--ink-primary)]">Backup &amp; Local Data</h2>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3.5 py-2 text-xs font-bold text-[var(--ink-primary)] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3.5 py-2 text-xs font-bold text-[var(--ink-primary)] cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" /> Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-rose-border)] bg-[var(--accent-rose-soft)] px-3.5 py-2 text-xs font-bold text-[var(--accent-rose)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Local Progress
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                resetLocalProgress();
                setConfirmReset(false);
                setStatusMessage('Local progress reset.');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-rose)] px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
            >
              Confirm Reset
            </button>
          )}
        </div>

        {statusMessage && (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-emerald)]">
            <CheckCircle2 className="h-4 w-4" /> {statusMessage}
          </div>
        )}
      </section>
    </div>
  );
}
