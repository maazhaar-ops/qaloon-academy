'use client';

import { ArrowRight } from 'lucide-react';
import type { VisualRuleStep } from '@/types/qaloon';
import { GlossaryChips } from '@/components/aids/GlossaryPopover';

export function VisualRuleWidgets({ step }: { step: VisualRuleStep }) {
  return (
    <div className="academy-card rounded-2xl p-5 sm:p-6">
      <span
        className="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
        style={{ backgroundColor: 'var(--accent-purple-soft)', color: 'var(--accent-purple)' }}
      >
        Visual Breakdown
      </span>
      <h3 className="mt-2 text-lg sm:text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
        {step.title}
      </h3>
      <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
        {step.subtitle}
      </p>

      {/* Harakat Bars */}
      {step.kind === 'harakat_bars' && step.harakatBars && (
        <div className="mt-5 space-y-3">
          {step.harakatBars.map((bar, idx) => {
            const pct = (bar.counts / 6) * 100;
            const barColor =
              bar.counts === 2
                ? 'var(--accent-emerald)'
                : bar.counts === 4
                  ? 'var(--accent-amber)'
                  : 'var(--accent-purple)';
            return (
              <div
                key={idx}
                className="rounded-xl border p-3.5"
                style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {bar.label}
                  </span>
                  <span className="font-bold" style={{ color: barColor }}>
                    {bar.counts} Harakat · {bar.readers}
                  </span>
                </div>
                <div
                  className="mt-2 h-3 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: 'var(--bg-surface)' }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, backgroundColor: barColor }}
                  />
                </div>
                {bar.note && (
                  <div className="mt-1.5 text-[11.5px]" style={{ color: 'var(--ink-secondary)' }}>
                    {bar.note}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Vowel Spectrum */}
      {step.kind === 'vowel_spectrum' && step.spectrumExample && (
        <div className="mt-5 space-y-4">
          <div
            dir="rtl"
            className="rounded-xl border p-4 text-center font-arabic-uthmani text-2xl sm:text-3xl"
            style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
          >
            {step.spectrumExample.wordAr}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { title: '0% — Pure Fath (الفتح)', desc: step.spectrumExample.fathLabel, bg: 'var(--accent-emerald-soft)', border: 'var(--accent-emerald-border)', ink: 'var(--accent-emerald)' },
              { title: '50% — Taqlil (التقليل)', desc: step.spectrumExample.taqlilLabel, bg: 'var(--accent-amber-soft)', border: 'var(--accent-amber-border)', ink: 'var(--accent-amber)' },
              { title: '100% — Major Imalah (الإمالة)', desc: step.spectrumExample.imalahLabel, bg: 'var(--accent-rose-soft)', border: 'var(--accent-rose-border)', ink: 'var(--accent-rose)' },
            ].map((col) => (
              <div
                key={col.title}
                className="rounded-xl border p-3.5 text-xs"
                style={{ backgroundColor: col.bg, borderColor: col.border }}
              >
                <div className="font-bold" style={{ color: col.ink }}>
                  {col.title}
                </div>
                <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {col.desc}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {step.spectrumExample.readersNote}
          </p>
        </div>
      )}

      {/* Word Transform */}
      {step.kind === 'word_transform' && step.transforms && (
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          {step.transforms.map((tr, i) => (
            <div
              key={i}
              className="relative rounded-xl border p-4"
              style={{
                backgroundColor: i === step.transforms!.length - 1 ? 'var(--accent-emerald-soft)' : 'var(--bg-well)',
                borderColor: i === step.transforms!.length - 1 ? 'var(--accent-emerald-border)' : 'var(--border-subtle)',
              }}
            >
              <div className="text-[11px] font-bold uppercase tracking-wide" style={{ color: 'var(--accent-emerald)' }}>
                {tr.stage}
              </div>
              <p
                dir="rtl"
                className="mt-2 text-right font-arabic-uthmani text-2xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                {tr.arabic}
              </p>
              <p className="mt-1 text-xs font-mono" style={{ color: 'var(--ink-secondary)' }}>
                {tr.transliteration}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {tr.note}
              </p>
              {i < step.transforms!.length - 1 && (
                <ArrowRight
                  className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 h-4 w-4 z-10"
                  style={{ color: 'var(--accent-emerald)' }}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Isnad Chain Timeline */}
      {step.kind === 'isnad_chain' && step.isnadChain && (
        <div className="mt-5 space-y-2.5">
          {step.isnadChain.map((node, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-xl border p-3.5"
              style={{
                backgroundColor: node.highlight ? 'var(--accent-emerald-soft)' : 'var(--bg-well)',
                borderColor: node.highlight ? 'var(--accent-emerald-border)' : 'var(--border-subtle)',
              }}
            >
              <div
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                style={{
                  backgroundColor: node.highlight ? 'var(--accent-emerald)' : 'var(--bg-surface)',
                  color: node.highlight ? '#ffffff' : 'var(--ink-secondary)',
                }}
              >
                {idx + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--accent-emerald)' }}
                    >
                      {node.generation}
                    </span>
                    <span className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {node.nameEn}
                    </span>
                    {node.years && (
                      <span className="text-xs font-semibold" style={{ color: 'var(--accent-amber)' }}>
                        ({node.years})
                      </span>
                    )}
                  </div>
                  <span dir="rtl" className="font-arabic-classical text-sm font-semibold" style={{ color: 'var(--accent-emerald)' }}>
                    {node.nameAr}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {node.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <GlossaryChips ids={step.glossaryIds} />
    </div>
  );
}
