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
      {/* Stats Header */}
      <section className="academy-card rounded-3xl p-5 sm:p-6">
        <h1 className="text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          Learner Profile &amp; Preferences
        </h1>
        <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Your study progress is saved automatically on this device—sign in optionally with Google to sync across devices.
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Lessons Completed', value: `${completedLessonIds.length}/${ALL_LESSONS.length}` },
            { label: 'Units Mastered', value: `${masteredUnits}/${COURSE_UNITS.length}` },
            { label: 'Total XP · Streak', value: `${xp} XP · ${streakDays}d` },
            { label: 'Bookmarks', value: `${bookmarkedBaytIds.length} Matn · ${bookmarkedFarshIds.length} Farsh` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border p-3.5"
              style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                {stat.label}
              </div>
              <div className="mt-1 text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cloud Sync Account Card */}
      <section className="academy-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: user ? 'var(--accent-emerald-soft)' : 'var(--bg-well)',
                color: user ? 'var(--accent-emerald)' : 'var(--ink-muted)',
              }}
            >
              {user ? <Cloud className="h-5 w-5" /> : <CloudOff className="h-5 w-5" />}
            </div>
            <div>
              <h2 className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                {user ? user.displayName || user.email || 'Signed-in Learner' : 'Cross-Device Sync'}
              </h2>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                {authLoading
                  ? 'Checking account status...'
                  : user
                    ? `${user.email ?? ''} · Status: ${syncStatus === 'syncing' ? 'Syncing...' : syncStatus === 'error' ? 'Sync error' : 'Up to date'}`
                    : 'Optional: sign in with Google to back up lessons, quizzes, SRS flashcards, and bookmarks.'}
              </p>
            </div>
          </div>

          {user ? (
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-well)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent-emerald)' }}
            >
              Sign in with Google
            </button>
          )}
        </div>

        {authError && (
          <div
            role="alert"
            className="rounded-xl border p-3 text-xs space-y-2"
            style={{
              backgroundColor: 'var(--accent-amber-soft)',
              borderColor: 'var(--accent-amber-border)',
              color: 'var(--ink-primary)',
            }}
          >
            <p>{authError}</p>
            {standaloneUrl && (
              <a
                href={standaloneUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold underline"
                style={{ color: 'var(--accent-emerald)' }}
              >
                Open in standalone browser tab <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        )}
      </section>

      {/* Reading & Display Preferences */}
      <section className="academy-card rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} />
          <h2 className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
            Reading &amp; Scholarly Preferences
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <div className="font-bold" style={{ color: 'var(--ink-primary)' }}>
              Scholarly Annotations Mode
            </div>
            <div className="flex gap-2">
              {[
                { id: 'full' as const, label: 'Full Scholarly ([Brackets] + Footnotes)' },
                { id: 'primary_only' as const, label: 'Primary Muqaddam Only' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScholarlyMode(opt.id)}
                  className="flex-1 rounded-xl border px-3 py-2 font-semibold cursor-pointer"
                  style={{
                    backgroundColor: scholarlyMode === opt.id ? 'var(--accent-emerald-soft)' : 'var(--bg-well)',
                    borderColor: scholarlyMode === opt.id ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                    color: scholarlyMode === opt.id ? 'var(--accent-emerald)' : 'var(--ink-secondary)',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold" style={{ color: 'var(--ink-primary)' }}>
              Default Verse Numbering (Farsh Explorer)
            </div>
            <div className="flex gap-2">
              {[
                { id: 'kufi' as const, label: 'Kufi (6,236 — Hafs Default)' },
                { id: 'madani1' as const, label: 'Madani I (6,214 — Qaloon)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVerseNumbering(opt.id)}
                  className="flex-1 rounded-xl border px-3 py-2 font-semibold cursor-pointer"
                  style={{
                    backgroundColor: verseNumbering === opt.id ? 'var(--accent-emerald-soft)' : 'var(--bg-well)',
                    borderColor: verseNumbering === opt.id ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                    color: verseNumbering === opt.id ? 'var(--accent-emerald)' : 'var(--ink-secondary)',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold" style={{ color: 'var(--ink-primary)' }}>
              Appearance Theme
            </div>
            <div className="flex gap-2">
              {(['light', 'dark'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTheme(t)}
                  className="flex-1 rounded-xl border px-3 py-2 font-semibold capitalize cursor-pointer"
                  style={{
                    backgroundColor: theme === t ? 'var(--accent-emerald-soft)' : 'var(--bg-well)',
                    borderColor: theme === t ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                    color: theme === t ? 'var(--accent-emerald)' : 'var(--ink-secondary)',
                  }}
                >
                  {t === 'light' ? 'Warm Parchment (Light)' : 'Deep Slate (Dark)'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold" style={{ color: 'var(--ink-primary)' }}>
              Arabic Script Size
            </div>
            <div className="flex gap-2">
              {(['md', 'lg', 'xl'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setArabicFontScale(sz)}
                  className="flex-1 rounded-xl border px-3 py-2 font-semibold uppercase cursor-pointer"
                  style={{
                    backgroundColor: arabicFontScale === sz ? 'var(--accent-emerald-soft)' : 'var(--bg-well)',
                    borderColor: arabicFontScale === sz ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                    color: arabicFontScale === sz ? 'var(--accent-emerald)' : 'var(--ink-secondary)',
                  }}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold" style={{ color: 'var(--ink-primary)' }}>
              Daily XP Target ({dailyGoalXp} XP)
            </div>
            <div className="flex gap-2">
              {[30, 50, 100, 150].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setDailyGoalXp(g)}
                  className="flex-1 rounded-xl border px-3 py-2 font-semibold cursor-pointer"
                  style={{
                    backgroundColor: dailyGoalXp === g ? 'var(--accent-emerald-soft)' : 'var(--bg-well)',
                    borderColor: dailyGoalXp === g ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                    color: dailyGoalXp === g ? 'var(--accent-emerald)' : 'var(--ink-secondary)',
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center justify-between rounded-xl border px-3 py-2.5 cursor-pointer" style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}>
              <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Show Pronunciation Transliteration
              </span>
              <input
                type="checkbox"
                checked={showTransliteration}
                onChange={(e) => setShowTransliteration(e.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border px-3 py-2.5 cursor-pointer" style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}>
              <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Expand Arabic Sharh by Default
              </span>
              <input
                type="checkbox"
                checked={showArabicSharh}
                onChange={(e) => setShowArabicSharh(e.target.checked)}
              />
            </label>
          </div>
        </div>
      </section>

      {/* Backup & Reset */}
      <section className="academy-card rounded-3xl p-5 sm:p-6 space-y-3">
        <h2 className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
          Backup &amp; Local Data
        </h2>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer"
            style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
          >
            <Download className="h-3.5 w-3.5" /> Export Progress JSON
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer"
            style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
          >
            <Upload className="h-3.5 w-3.5" /> Import Backup JSON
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
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-rose-soft)', borderColor: 'var(--accent-rose-border)', color: 'var(--accent-rose)' }}
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Local Progress
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                resetLocalProgress();
                setConfirmReset(false);
                setStatusMessage('Local study progress has been reset.');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent-rose)' }}
            >
              Confirm Permanent Local Reset
            </button>
          )}
        </div>

        {statusMessage && (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--accent-emerald)' }}>
            <CheckCircle2 className="h-4 w-4" /> {statusMessage}
          </div>
        )}
      </section>
    </div>
  );
}
