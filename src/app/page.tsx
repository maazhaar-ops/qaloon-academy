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
  Clock,
  Flame,
  Layers,
  Play,
  ScrollText,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_LESSONS, COURSE_UNITS } from '@/data/curriculum';
import { FARSH_ENTRIES, MATN_QALOON } from '@/data/datasets';
import { useCourseStore } from '@/store/use-course-store';

export default function CourseHomePage() {
  const completedLessonIds = useCourseStore((s) => s.completedLessonIds);
  const unitQuizBestScores = useCourseStore((s) => s.unitQuizBestScores);
  const streakDays = useCourseStore((s) => s.streakDays);
  const dailyXpToday = useCourseStore((s) => s.dailyXpToday);
  const dailyGoalXp = useCourseStore((s) => s.dailyGoalXp);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  const nextLesson =
    ALL_LESSONS.find((l) => !completedLessonIds.includes(l.id)) ?? ALL_LESSONS[0];
  const nextUnit = COURSE_UNITS.find((u) => u.id === nextLesson.unitId);

  const [expandedUnitIds, setExpandedUnitIds] = useState<string[]>([
    nextLesson.unitId,
    'unit-0',
  ]);

  useEffect(() => {
    setActiveContext({ page: 'home' });
  }, [setActiveContext]);

  const completedSet = new Set(completedLessonIds);
  const totalLessons = ALL_LESSONS.length;
  const completedCount = completedLessonIds.filter((id) =>
    ALL_LESSONS.some((l) => l.id === id)
  ).length;
  const overallPct = Math.round((completedCount / totalLessons) * 100);
  const dailyPct = Math.min(100, Math.round((dailyXpToday / Math.max(1, dailyGoalXp)) * 100));

  function toggleUnit(unitId: string) {
    setExpandedUnitIds((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId]
    );
  }

  return (
    <div className="space-y-6">
      {/* Regal Madinah Emerald Hero Card */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--accent-emerald-border)] bg-gradient-to-br from-[#1b5e4a] to-[#124234] p-5 text-white shadow-md sm:p-7">
        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wide text-[#f6dc93] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {completedCount === 0
                  ? 'Riwayat Qaloon · Tariq al-Shatibiyyah'
                  : `Up Next · Unit ${nextUnit?.order ?? 0}`}
              </span>
            </div>

            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {completedCount === 0
                ? 'Master the Madinan Recitation of Imam Qaloon'
                : nextLesson.title}
            </h1>

            <p className="mt-1.5 text-sm leading-relaxed text-white/85">
              {completedCount === 0
                ? "Biographies of Imam Nafi' & Imam Qaloon, the foremost accepted recitation with secondary faces in [brackets], interactive Tahrirat, and all 114 surahs of Farsh."
                : nextLesson.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                href={`/lesson/${nextLesson.id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#e2b147] px-5 py-2.5 text-sm font-extrabold text-[#16201c] shadow-xs transition hover:bg-[#efc463]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{completedCount === 0 ? 'Start Lesson 1' : 'Continue Learning'}</span>
              </Link>
              <Link
                href="/guide"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/14 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/22"
              >
                <BookOpen className="h-4 w-4 text-[#f6dc93]" />
                <span>Biographies &amp; Guide</span>
              </Link>
              <Link
                href="/crash-course"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/18"
              >
                <Zap className="h-4 w-4 text-[#f6dc93]" />
                <span>Tahrirat Simulator</span>
              </Link>
            </div>
          </div>

          {/* Frosted Progress Panel */}
          <div className="flex shrink-0 flex-row gap-3 rounded-2xl bg-black/20 p-4 backdrop-blur-xs sm:w-56 sm:flex-col">
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs font-semibold text-white/80">
                <span className="flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-[#f6dc93]" />
                  Daily Goal
                </span>
                <span>
                  {dailyXpToday}/{dailyGoalXp} XP
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-[#e2b147] transition-all"
                  style={{ width: `${dailyPct}%` }}
                />
              </div>
              <p className="mt-1 text-[11px] text-white/70">
                {streakDays > 0 ? `${streakDays}-day streak active` : 'Start your streak today'}
              </p>
            </div>

            <div className="flex-1 border-l border-white/15 pl-3 sm:border-l-0 sm:border-t sm:pl-0 sm:pt-3">
              <div className="flex items-center justify-between text-xs font-semibold text-white/80">
                <span>Course Mastery</span>
                <span>{overallPct}%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-[#52c6a1] transition-all"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <p className="mt-1 text-[11px] text-white/70">
                {completedCount}/{totalLessons} lessons complete
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Unified 4-Way Reference Strip */}
      <section className="academy-card grid grid-cols-2 divide-y sm:grid-cols-4 sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] overflow-hidden rounded-2xl">
        {[
          { href: '/guide', title: 'Biographies & Guide', sub: '15 Chapters · Isnad', icon: BookOpen },
          { href: '/crash-course', title: 'Crash & Tahrirat', sub: '6 Live Scenarios', icon: Zap },
          { href: '/farsh', title: '114-Surah Farsh', sub: `${FARSH_ENTRIES.length.toLocaleString()} Words · Madani I`, icon: Layers },
          { href: '/matn', title: 'Qaloon Matn', sub: `${MATN_QALOON.length} Shatibiyyah Abyat`, icon: ScrollText },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 p-3.5 transition hover:bg-[var(--bg-well)]/65"
            >
              <Icon className="h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)]">
                  {item.title}
                </div>
                <div className="truncate text-[11px] text-[var(--ink-muted)]">{item.sub}</div>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Curriculum Heading */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div>
          <h2 className="text-lg font-extrabold text-[var(--ink-primary)]">
            Structured Course Path ({COURSE_UNITS.length} Units · {totalLessons} Lessons)
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            All units open from day one — complete lessons to unlock spaced-repetition flashcards.
          </p>
        </div>
        <Link
          href="/practice"
          className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-emerald)] hover:underline"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Practice Hub</span>
        </Link>
      </div>

      {/* Clean Monochrome-Emerald Unit Accordions */}
      <section className="space-y-3">
        {COURSE_UNITS.map((unit) => {
          const doneInUnit = unit.lessons.filter((l) => completedSet.has(l.id)).length;
          const unitPct = Math.round((doneInUnit / unit.lessons.length) * 100);
          const quizScore = unitQuizBestScores[unit.id];
          const isOpen = expandedUnitIds.includes(unit.id);
          const isCurrent = nextLesson.unitId === unit.id;

          return (
            <div
              key={unit.id}
              className={`academy-card overflow-hidden rounded-2xl transition ${
                isCurrent ? 'ring-1 ring-[var(--accent-emerald)]/40' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => toggleUnit(unit.id)}
                className="flex w-full items-start justify-between gap-3 p-4 text-left transition hover:bg-[var(--bg-well)]/45 sm:p-5 cursor-pointer"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-extrabold ${
                      unitPct === 100
                        ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald)] text-white'
                        : isCurrent
                          ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-well)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {unitPct === 100 ? <CheckCircle2 className="h-5 w-5" /> : `U${unit.order}`}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--ink-muted)]">
                        {unit.scopeBadge}
                      </span>
                      <span className="text-[var(--border-strong)]">·</span>
                      <span dir="rtl" className="font-arabic-classical text-xs text-[var(--accent-amber)]">
                        {unit.titleAr}
                      </span>
                    </div>

                    <h3 className="mt-0.5 text-base font-extrabold text-[var(--ink-primary)]">
                      {unit.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {unit.subtitle}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[var(--ink-muted)]">
                      <span>
                        {doneInUnit}/{unit.lessons.length} lessons
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />~{unit.estimatedMinutes} min
                      </span>
                      {quizScore !== undefined && (
                        <span className="inline-flex items-center gap-1 text-[var(--accent-emerald)]">
                          <Trophy className="h-3 w-3" />
                          Quiz Best: {quizScore}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 pt-1 text-[var(--ink-muted)]">
                  {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </div>
              </button>

              <div className="h-0.5 bg-[var(--bg-well)]">
                <div
                  className="h-full bg-[var(--accent-emerald)] transition-all"
                  style={{ width: `${unitPct}%` }}
                />
              </div>

              {isOpen && (
                <div className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-elevated)]/65">
                  {unit.lessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.id);
                    const isNext = nextLesson.id === lesson.id;

                    return (
                      <Link
                        key={lesson.id}
                        href={`/lesson/${lesson.id}`}
                        className="flex items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-[var(--bg-well)]/60 sm:px-5"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              isDone
                                ? 'bg-[var(--accent-emerald)] text-white'
                                : isNext
                                  ? 'border-2 border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]'
                                  : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-muted)]'
                            }`}
                          >
                            {isDone ? <CheckCircle2 className="h-4 w-4" /> : lesson.order}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[var(--ink-primary)]">
                              {lesson.title}
                            </p>
                            <p className="mt-0.5 text-xs text-[var(--ink-secondary)] line-clamp-1">
                              {lesson.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 text-xs font-bold text-[var(--accent-emerald)]">
                          <span className="hidden text-[11px] font-semibold text-[var(--ink-muted)] sm:inline">
                            {lesson.estimatedMinutes}m · +{lesson.xpReward} XP
                          </span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </Link>
                    );
                  })}

                  <Link
                    href={`/quiz/${unit.id}`}
                    className="flex items-center justify-between gap-3 bg-[var(--accent-emerald-soft)]/55 px-4 py-3 text-xs font-bold text-[var(--accent-emerald)] transition hover:bg-[var(--accent-emerald-soft)] sm:px-5"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Award className="h-4 w-4" />
                      Unit {unit.order} Mastery Quiz ({unit.masteryQuiz.length} questions)
                      {quizScore !== undefined && ` · Best ${quizScore}%`}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
