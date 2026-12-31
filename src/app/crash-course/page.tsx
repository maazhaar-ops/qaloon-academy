'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { CRASH_COURSE_CLUSTERS } from '@/data/crash-course';
import { TahriratSimulator } from '@/components/tahrirat/TahriratSimulator';
import {
  FootnoteBadge,
  FootnoteListSection,
  SecondaryBracketPill,
} from '@/components/scholarly/ScholarlyAnnotation';
import { useCourseStore } from '@/store/use-course-store';

export default function CrashCoursePage() {
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  useEffect(() => {
    setActiveContext({ page: 'crash-course' });
  }, [setActiveContext]);

  const allFootnotes = CRASH_COURSE_CLUSTERS.flatMap((c) =>
    c.items.map((i) => i.footnoteId).filter((x): x is string => Boolean(x))
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
            15-Minute Rapid Summary
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink-primary)]">
            Crash Course &amp; Tahrirat Simulator
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)] max-w-2xl">
            Test Shatibiyyah combinations live, then review all 15 essential Hafs → Qaloon rules at a glance.
          </p>
        </div>
        <Link
          href="/guide"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--bg-well)] self-start sm:self-auto"
        >
          <BookOpen className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          Full 15-Chapter Guide
        </Link>
      </header>

      <TahriratSimulator />

      {/* Clean Unified Usul Cheat Sheet */}
      <div className="space-y-6 pt-2">
        {CRASH_COURSE_CLUSTERS.map((cluster) => (
          <section key={cluster.id} className="space-y-2.5">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--ink-primary)]">
                {cluster.title}
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">{cluster.subtitle}</p>
            </div>

            <div className="academy-card divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl">
              {cluster.items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-sm font-bold text-[var(--ink-primary)]">{item.title}</h3>
                      <span dir="rtl" className="font-arabic-classical text-xs text-[var(--accent-amber)]">
                        {item.titleAr}
                      </span>
                      <span className="text-[11px] text-[var(--ink-muted)]">· {item.ayahRef}</span>
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                      <strong className="font-semibold text-[var(--ink-secondary)]">Hafs:</strong>{' '}
                      {item.hafsAnchor}
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-primary)]">
                      <strong className="font-bold text-[var(--accent-emerald)]">Qaloon:</strong>{' '}
                      {item.qaloonPrimary}
                      <SecondaryBracketPill textEn={item.secondaryBracket} />
                      {scholarlyMode === 'full' && item.footnoteId && (
                        <FootnoteBadge footnoteId={item.footnoteId} />
                      )}
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <div
                      dir="rtl"
                      className="rounded-xl bg-[var(--bg-well)] px-3 py-1.5 font-arabic-uthmani text-lg text-[var(--ink-primary)]"
                    >
                      {item.exampleAr}
                    </div>
                    <Link
                      href={`/lesson/${item.lessonId}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-emerald)] hover:underline"
                    >
                      Lesson <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <FootnoteListSection footnoteIds={allFootnotes} title="Crash Course Footnotes" />
    </div>
  );
}
