'use client';

import type { HafsCompareStep } from '@/types/qaloon';
import { useCourseStore } from '@/store/use-course-store';
import {
  FootnoteBadge,
  SecondaryBracketPill,
} from '@/components/scholarly/ScholarlyAnnotation';
import { GlossaryChips } from '@/components/aids/GlossaryPopover';

const TONE_MAP = {
  emerald: { bg: 'var(--accent-emerald-soft)', border: 'var(--accent-emerald-border)', ink: 'var(--accent-emerald)' },
  amber: { bg: 'var(--accent-amber-soft)', border: 'var(--accent-amber-border)', ink: 'var(--accent-amber)' },
  rose: { bg: 'var(--accent-rose-soft)', border: 'var(--accent-rose-border)', ink: 'var(--accent-rose)' },
  sky: { bg: 'var(--accent-sky-soft)', border: 'var(--accent-sky-border)', ink: 'var(--accent-sky)' },
  purple: { bg: 'var(--accent-purple-soft)', border: 'var(--accent-purple-border)', ink: 'var(--accent-purple)' },
  neutral: { bg: 'var(--bg-well)', border: 'var(--border-subtle)', ink: 'var(--ink-secondary)' },
};

export function HafsCompareCard({ step }: { step: HafsCompareStep }) {
  const showTransliteration = useCourseStore((s) => s.showTransliteration);
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);

  return (
    <div className="academy-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className="rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
          style={{ backgroundColor: 'var(--accent-sky-soft)', color: 'var(--accent-sky)' }}
        >
          Hafs → Qaloon Comparison
        </span>
        <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
          {step.ayahRef}
        </span>
      </div>

      <h3 className="mt-2 text-lg sm:text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
        {step.title}
      </h3>
      <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
        {step.intro}
      </p>

      {/* Hafs Baseline */}
      <div
        className="mt-4 rounded-xl border p-4"
        style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
          Hafs &apos;an &apos;Asim Baseline
        </div>
        <p
          dir="rtl"
          className="mt-2 text-right font-arabic-uthmani text-2xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          {step.hafsBaseline.arabic}
        </p>
        {showTransliteration && (
          <p className="mt-1 text-xs font-mono" style={{ color: 'var(--ink-secondary)' }}>
            {step.hafsBaseline.transliteration}
          </p>
        )}
        <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {step.hafsBaseline.explanation}
        </p>
      </div>

      {/* Qaloon Variants */}
      <div className="mt-4 space-y-3">
        {step.variants.map((v, i) => {
          const t = TONE_MAP[v.badgeTone] ?? TONE_MAP.emerald;
          return (
            <div
              key={i}
              className="rounded-xl border p-4"
              style={{ backgroundColor: t.bg, borderColor: t.border }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold" style={{ color: t.ink }}>
                  {v.label}
                </span>
                <div className="flex flex-wrap gap-1">
                  {v.readers.map((r, ri) => (
                    <span
                      key={ri}
                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                      style={{ backgroundColor: 'var(--bg-surface)', color: t.ink }}
                    >
                      {r.name}
                      {r.ramz && <span className="font-arabic-uthmani text-xs">({r.ramz})</span>}
                    </span>
                  ))}
                </div>
              </div>
              <p
                dir="rtl"
                className="mt-2 text-right font-arabic-uthmani text-2xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                {v.arabic}
              </p>
              {showTransliteration && (
                <p className="mt-1 text-xs font-mono" style={{ color: 'var(--ink-secondary)' }}>
                  {v.transliteration}
                </p>
              )}
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                {v.explanation}
                <SecondaryBracketPill textEn={v.secondaryBracketEn} />
                {scholarlyMode === 'full' &&
                  v.footnoteIds?.map((fid, idx) => (
                    <FootnoteBadge key={fid} footnoteId={fid} indexNumber={idx + 1} />
                  ))}
              </p>
            </div>
          );
        })}
      </div>

      <GlossaryChips ids={step.glossaryIds} />
    </div>
  );
}
