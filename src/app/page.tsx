'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  Layers,
  Play,
  ScrollText,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ALL_LESSONS, COURSE_UNITS } from '@/data/curriculum';
import { FARSH_ENTRIES, MATN_QALOON } from '@/data/datasets';
import { useCourseStore } from '@/store/use-course-store';
import { cn } from '@/lib/cn';

const UNIT_ACCENT = {
  emerald: { bg: 'var(--accent-emerald-soft)', ink: 'var(--accent-emerald)', border: 'var(--accent-emerald-border)' },
  teal: { bg: 'var(--accent-emerald-soft)', ink: 'var(--accent-emerald)', border: 'var(--accent-emerald-border)' },
  amber: { bg: 'var(--accent-amber-soft)', ink: 'var(--accent-amber)', border: 'var(--accent-amber-border)' },
  sky: { bg: 'var(--accent-sky-soft)', ink: 'var(--accent-sky)', border: 'var(--accent-sky-border)' },
  purple: { bg: 'var(--accent-purple-soft)', ink: 'var(--accent-purple)', border: 'var(--accent-purple-border)' },
  rose: { bg: 'var(--accent-rose-soft)', ink: 'var(--accent-rose)', border: 'var(--accent-rose-border)' },
};

export default function CourseHomePage() {
  const completedLessonIds = useCourseStore((s) => s.completedLessonIds);
  const unitQuizBestScores = useCourseStore((s) => s.unitQuizBestScores);
  const xp = useCourseStore((s) => s.xp);
  const streakDays = useCourseStore((s) => s.streakDays);
  const dailyXpToday = useCourseStore((s) => s.dailyXpToday);
  const dailyGoalXp = useCourseStore((s) => s.dailyGoalXp);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  const nextLesson =
    ALL_LESSONS.find((l) => !completedLessonIds.includes(l.id)) ?? ALL_LESSONS[0];

  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>(() => ({
    [nextLesson.unitId]: true,
    'unit-0': true,
  }));

  useEffect(() => {
    setActiveContext({ page: 'home' });
  }, [setActiveContext]);

  const totalLessons = ALL_LESSONS.length;
  const completedCount = completedLessonIds.length;
  const overallPct = Math.round((completedCount / totalLessons) * 100);
  const dailyPct = Math.min(100, Math.round((dailyXpToday / Math.max(1, dailyGoalXp)) * 100));

  function toggleUnit(id: string) {
    setExpandedUnits((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section
        className="academy-card relative overflow-hidden rounded-3xl p-5 sm:p-7"
        style={{
          background:
            'linear-gradient(135deg, var(--bg-surface) 0%, var(--accent-emerald-soft) 100%)',
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide"
                style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--accent-emerald)' }}
              >
                Tariq al-Shatibiyyah · Al-Muqaddam + [Brackets]
              </span>
              <span
                dir="rtl"
                className="font-arabic-uthmani text-base font-bold"
                style={{ color: 'var(--accent-amber)' }}
              >
                رِوَايَةُ قَالُونَ عَنْ نَافِعٍ الْمَدَنِيِّ
              </span>
            </div>

            <h1
              className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              Master the Madinan Recitation of Imam Qaloon
            </h1>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              A structured, Hafs-anchored interactive academy featuring the biographies of Imam Nafi&apos; &amp; Imam Qaloon, the foremost accepted recitation (<em>al-muqaddam fi al-ada&apos;</em>) with secondary <em>Shatibiyyah</em> faces in{' '}
              <span
                className="rounded px-1.5 py-0.5 font-semibold"
                style={{ backgroundColor: 'var(--bracket-bg)', color: 'var(--bracket-ink)' }}
              >
                [gold brackets]
              </span>
              , scholarly footnotes, an interactive Tahrirat Simulator, and all 114 surahs of Farsh.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                href={`/lesson/${nextLesson.id}`}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95"
                style={{ backgroundColor: 'var(--accent-emerald)' }}
              >
                <Play className="h-4 w-4 fill-current" />
                {completedCount === 0 ? 'Start Unit 0: Imam Nafi\'' : `Continue: ${nextLesson.title}`}
              </Link>
              <Link
                href="/guide"
                className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-bold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              >
                <BookOpen className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} />
                Biographies &amp; Guide
              </Link>
            </div>
          </div>

          {/* Daily Goal & Mastery Card */}
          <div
            className="w-full md:w-64 shrink-0 rounded-2xl border p-4 space-y-3"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between text-xs font-bold">
              <span style={{ color: 'var(--ink-secondary)' }}>Daily Study Goal</span>
              <span style={{ color: 'var(--accent-emerald)' }}>
                {dailyXpToday} / {dailyGoalXp} XP
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-well)' }}>
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${dailyPct}%`, backgroundColor: 'var(--accent-emerald)' }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="rounded-xl p-2" style={{ backgroundColor: 'var(--bg-well)' }}>
                <div className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  {overallPct}%
                </div>
                <div className="text-[10px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  Course
                </div>
              </div>
              <div className="rounded-xl p-2" style={{ backgroundColor: 'var(--bg-well)' }}>
                <div className="inline-flex items-center gap-0.5 text-sm font-extrabold" style={{ color: 'var(--accent-amber)' }}>
                  <Flame className="h-3.5 w-3.5" />
                  {streakDays}
                </div>
                <div className="text-[10px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  Streak
                </div>
              </div>
              <div className="rounded-xl p-2" style={{ backgroundColor: 'var(--bg-well)' }}>
                <div className="text-sm font-extrabold" style={{ color: 'var(--accent-emerald)' }}>
                  {xp}
                </div>
                <div className="text-[10px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  Total XP
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Launch Feature Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            href: '/guide',
            title: 'Biographies & Guide',
            desc: 'Imam Nafi\', Imam Qaloon, Golden Isnad & 15 Chapters.',
            icon: BookOpen,
            tone: 'emerald',
          },
          {
            href: '/crash-course',
            title: 'Crash Course & Tahrirat',
            desc: '15-min Usul Sheet + 6-scenario Tahrirat Simulator.',
            icon: Zap,
            tone: 'amber',
          },
          {
            href: '/farsh',
            title: '114-Surah Farsh',
            desc: `${FARSH_ENTRIES.length.toLocaleString()} words, Kufi↔Madani I & 34 Tafarrudat.`,
            icon: Layers,
            tone: 'sky',
          },
          {
            href: '/matn',
            title: 'Qaloon Matn',
            desc: `${MATN_QALOON.length} Shatibiyyah & Al-Badri abyat with Rumuz.`,
            icon: ScrollText,
            tone: 'purple',
          },
        ].map((card) => {
          const Icon = card.icon;
          const accent = UNIT_ACCENT[card.tone as keyof typeof UNIT_ACCENT];
          return (
            <Link
              key={card.href}
              href={card.href}
              className="academy-card group rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{ backgroundColor: accent.bg, color: accent.ink }}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="mt-3 flex items-center justify-between gap-1">
                <h2 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                  {card.title}
                </h2>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  style={{ color: 'var(--ink-muted)' }}
                />
              </div>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {card.desc}
              </p>
            </Link>
          );
        })}
      </section>

      {/* Structured 9-Unit Course Path */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Structured Curriculum ({COURSE_UNITS.length} Units · {totalLessons} Lessons)
            </h2>
            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              Every unit is freely browsable from day one — complete lessons to unlock spaced-repetition flashcards.
            </p>
          </div>
          <Link
            href="/practice"
            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-emerald)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Open Practice Hub
          </Link>
        </div>

        <div className="space-y-3">
          {COURSE_UNITS.map((unit) => {
            const open = Boolean(expandedUnits[unit.id]);
            const accent = UNIT_ACCENT[unit.colorTone];
            const doneInUnit = unit.lessons.filter((l) => completedLessonIds.includes(l.id)).length;
            const quizBest = unitQuizBestScores[unit.id];
            const mastered = typeof quizBest === 'number' && quizBest >= 80;

            return (
              <div key={unit.id} className="academy-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => toggleUnit(unit.id)}
                  className="flex w-full items-center justify-between gap-3 p-4 sm:p-5 text-left cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold"
                      style={{ backgroundColor: accent.bg, color: accent.ink, border: `1px solid ${accent.border}` }}
                    >
                      {unit.order}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                          style={{ backgroundColor: accent.bg, color: accent.ink }}
                        >
                          {unit.scopeBadge}
                        </span>
                        <span dir="rtl" className="font-arabic-classical text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                          {unit.titleAr}
                        </span>
                        {mastered && (
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                            style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
                          >
                            <Award className="h-3 w-3" /> Mastered ({quizBest}%)
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                        {unit.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {unit.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:block text-right">
                      <div className="text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                        {doneInUnit}/{unit.lessons.length}
                      </div>
                      <div className="text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                        ~{unit.estimatedMinutes} min
                      </div>
                    </div>
                    {open ? (
                      <ChevronUp className="h-5 w-5" style={{ color: 'var(--ink-muted)' }} />
                    ) : (
                      <ChevronDown className="h-5 w-5" style={{ color: 'var(--ink-muted)' }} />
                    )}
                  </div>
                </button>

                {open && (
                  <div
                    className="border-t px-4 py-3.5 sm:px-5 space-y-2"
                    style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}
                  >
                    {unit.lessons.map((lesson) => {
                      const isDone = completedLessonIds.includes(lesson.id);
                      return (
                        <Link
                          key={lesson.id}
                          href={`/lesson/${lesson.id}`}
                          className={cn(
                            'flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors hover:opacity-95'
                          )}
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: isDone ? 'var(--accent-emerald-border)' : 'var(--border-subtle)',
                          }}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                              style={{
                                backgroundColor: isDone ? 'var(--accent-emerald)' : 'var(--bg-well)',
                                color: isDone ? '#ffffff' : 'var(--ink-secondary)',
                              }}
                            >
                              {isDone ? <CheckCircle2 className="h-4 w-4" /> : lesson.order}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-bold truncate" style={{ color: 'var(--ink-primary)' }}>
                                {lesson.title}
                              </div>
                              <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                                {lesson.estimatedMinutes} min · +{lesson.xpReward} XP
                                {lesson.baytRange ? ` · ${lesson.baytRange}` : ''}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                        </Link>
                      );
                    })}

                    <Link
                      href={`/quiz/${unit.id}`}
                      className="flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-bold"
                      style={{
                        backgroundColor: accent.bg,
                        borderColor: accent.border,
                        color: accent.ink,
                      }}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Award className="h-4 w-4" />
                        Unit {unit.order} Mastery Quiz ({unit.masteryQuiz.length} questions)
                        {typeof quizBest === 'number' && ` — Best: ${quizBest}%`}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
