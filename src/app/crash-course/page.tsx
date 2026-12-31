'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Zap } from 'lucide-react';
import { CRASH_COURSE_CLUSTERS } from '@/data/crash-course';
import { TahriratSimulator } from '@/components/tahrirat/TahriratSimulator';
import {
  FootnoteBadge,
  FootnoteListSection,
  SecondaryBracketPill,
} from '@/components/scholarly/ScholarlyAnnotation';
import { useCourseStore } from '@/store/use-course-store';

const TONE_ACCENTS = {
  emerald: { bg: 'var(--accent-emerald-soft)', border: 'var(--accent-emerald-border)', ink: 'var(--accent-emerald)' },
  amber: { bg: 'var(--accent-amber-soft)', border: 'var(--accent-amber-border)', ink: 'var(--accent-amber)' },
  sky: { bg: 'var(--accent-sky-soft)', border: 'var(--accent-sky-border)', ink: 'var(--accent-sky)' },
  purple: { bg: 'var(--accent-purple-soft)', border: 'var(--accent-purple-border)', ink: 'var(--accent-purple)' },
};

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
      <section className="academy-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
              style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
            >
              <Zap className="h-3.5 w-3.5" /> 15-Minute Rapid Mastery
            </span>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Qaloon Crash Course &amp; Interactive Tahrirat Simulator
            </h1>
            <p className="mt-1 text-xs sm:text-sm max-w-2xl leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              All 15 essential Hafs → Qaloon rules at a glance—anchored to <em>al-muqaddam fi al-ada&apos;</em> with secondary <em>Shatibiyyah</em> faces in{' '}
              <span
                className="rounded px-1.5 py-0.5 font-semibold"
                style={{ backgroundColor: 'var(--bracket-bg)', color: 'var(--bracket-ink)' }}
              >
                [brackets]
              </span>{' '}
              — followed by the live Tahrirat Simulator.
            </p>
          </div>
          <Link
            href="/guide"
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold"
            style={{
              backgroundColor: 'var(--bg-well)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <BookOpen className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} />
            Full 15-Chapter Guide
          </Link>
        </div>
      </section>

      {/* Interactive Tahrirat Simulator Right Up Front / Easily Accessible */}
      <TahriratSimulator />

      {/* 4 Rapid Usul Clusters */}
      <div className="space-y-5">
        {CRASH_COURSE_CLUSTERS.map((cluster) => {
          const accent = TONE_ACCENTS[cluster.tone];
          return (
            <section key={cluster.id} className="space-y-3">
              <div>
                <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  {cluster.title}
                </h2>
                <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {cluster.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {cluster.items.map((item) => (
                  <article key={item.id} className="academy-card rounded-2xl p-4 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                            {item.title}
                          </h3>
                          <span dir="rtl" className="font-arabic-classical text-xs font-semibold" style={{ color: accent.ink }}>
                            {item.titleAr}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold shrink-0" style={{ color: 'var(--ink-muted)' }}>
                          {item.ayahRef}
                        </span>
                      </div>

                      <div
                        dir="rtl"
                        className="mt-2.5 rounded-xl border px-3 py-2 text-right font-arabic-uthmani text-xl"
                        style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
                      >
                        {item.exampleAr}
                      </div>

                      <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed">
                        <div style={{ color: 'var(--ink-muted)' }}>
                          <strong>Hafs:</strong> {item.hafsAnchor}
                        </div>
                        <div style={{ color: 'var(--ink-primary)' }}>
                          <strong style={{ color: 'var(--accent-emerald)' }}>Qaloon:</strong>{' '}
                          {item.qaloonPrimary}
                          <SecondaryBracketPill textEn={item.secondaryBracket} />
                          {scholarlyMode === 'full' && item.footnoteId && (
                            <FootnoteBadge footnoteId={item.footnoteId} />
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t flex justify-end" style={{ borderColor: 'var(--border-subtle)' }}>
                      <Link
                        href={`/lesson/${item.lessonId}`}
                        className="inline-flex items-center gap-1 text-xs font-bold"
                        style={{ color: 'var(--accent-emerald)' }}
                      >
                        Study Deep Lesson
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <FootnoteListSection footnoteIds={allFootnotes} title="Crash Course Scholarly Footnotes" />
    </div>
  );
}
