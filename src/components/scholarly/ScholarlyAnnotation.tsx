'use client';

import { useEffect, useRef, useState } from 'react';
import { BookMarked, ChevronDown, ChevronUp, X } from 'lucide-react';
import { SCHOLARLY_FOOTNOTES } from '@/data/footnotes';
import { useCourseStore } from '@/store/use-course-store';
import type { AnnotatedRuleText, FootnoteCategory } from '@/types/qaloon';
import { cn } from '@/lib/cn';

const CATEGORY_BADGES: Record<FootnoteCategory, { label: string; tone: string; bg: string }> = {
  secondary_face: {
    label: 'Shatibiyyah 2nd Face',
    tone: 'var(--accent-amber)',
    bg: 'var(--accent-amber-soft)',
  },
  taysir_divergence: {
    label: 'Taysir / Scholarly Note',
    tone: 'var(--accent-purple)',
    bg: 'var(--accent-purple-soft)',
  },
  biographical_source: {
    label: 'Historical Source',
    tone: 'var(--accent-emerald)',
    bg: 'var(--accent-emerald-soft)',
  },
  tahrir_note: {
    label: 'Tahrir Rule',
    tone: 'var(--accent-rose)',
    bg: 'var(--accent-rose-soft)',
  },
  verse_count: {
    label: 'Verse Count / Mushaf',
    tone: 'var(--accent-sky)',
    bg: 'var(--accent-sky-soft)',
  },
};

interface FootnoteBadgeProps {
  footnoteId: string;
  indexNumber?: number;
}

export function FootnoteBadge({ footnoteId, indexNumber }: FootnoteBadgeProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const fn = SCHOLARLY_FOOTNOTES[footnoteId];

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!fn) return null;
  const badge = CATEGORY_BADGES[fn.category];

  return (
    <span ref={wrapRef} className="relative inline-block align-baseline mx-0.5">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-label={`Scholarly footnote: ${fn.label}`}
        className="inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none transition-transform hover:scale-105 cursor-pointer"
        style={{
          color: 'var(--footnote-ink)',
          backgroundColor: 'var(--accent-emerald-soft)',
          border: '1px solid var(--accent-emerald-border)',
          verticalAlign: 'super',
        }}
      >
        {indexNumber ?? 'fn'}
      </button>

      {open && (
        <span
          role="dialog"
          aria-label={fn.label}
          className="fixed inset-x-3 bottom-20 z-50 md:absolute md:inset-x-auto md:bottom-auto md:left-0 md:top-full md:mt-2 block w-auto md:w-[340px] rounded-xl p-3.5 text-left text-xs leading-relaxed shadow-xl"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-strong)',
            color: 'var(--ink-primary)',
            boxShadow: 'var(--shadow-elevated)',
          }}
        >
          <span className="flex items-start justify-between gap-2 mb-1.5">
            <span className="flex flex-col gap-1">
              <span
                className="inline-flex w-fit items-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
                style={{ color: badge.tone, backgroundColor: badge.bg }}
              >
                {badge.label}
              </span>
              <span className="font-semibold text-[13px]" style={{ color: 'var(--ink-primary)' }}>
                {fn.label}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 hover:opacity-80 cursor-pointer"
              style={{ color: 'var(--ink-muted)' }}
              aria-label="Close footnote"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </span>

          <span className="block text-[12.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {fn.textEn}
          </span>

          {fn.arabicQuote && (
            <span
              dir="rtl"
              className="mt-2 block rounded-lg px-2.5 py-1.5 text-right font-arabic-uthmani text-base"
              style={{
                backgroundColor: 'var(--bg-well)',
                color: 'var(--ink-primary)',
              }}
            >
              {fn.arabicQuote}
            </span>
          )}

          <span
            className="mt-2 block border-t pt-1.5 text-[11px] font-medium"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
          >
            Source: {fn.sourceCitation}
          </span>
        </span>
      )}
    </span>
  );
}

interface SecondaryBracketPillProps {
  textEn?: string;
  textAr?: string;
  className?: string;
}

export function SecondaryBracketPill({ textEn, textAr, className }: SecondaryBracketPillProps) {
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  if (scholarlyMode === 'primary_only') return null;
  if (!textEn && !textAr) return null;

  return (
    <span
      className={cn(
        'inline rounded-md px-1.5 py-0.5 text-[0.88em] font-medium mx-1 align-baseline',
        className
      )}
      style={{
        backgroundColor: 'var(--bracket-bg)',
        border: '1px solid var(--bracket-border)',
        color: 'var(--bracket-ink)',
      }}
      title="Authentic secondary face in Tariq al-Shatibiyyah"
    >
      [{textEn ?? ''}
      {textEn && textAr ? ' ' : ''}
      {textAr && (
        <span dir="rtl" className="font-arabic-uthmani text-[1.1em] leading-none">
          {textAr}
        </span>
      )}
      ]
    </span>
  );
}

interface ScholarlyAnnotationProps {
  rule: AnnotatedRuleText;
  footnoteIndexMap?: Record<string, number>;
  className?: string;
}

export function ScholarlyAnnotation({
  rule,
  footnoteIndexMap,
  className,
}: ScholarlyAnnotationProps) {
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);

  return (
    <span className={cn('inline', className)}>
      <span>{rule.primaryEn}</span>
      {rule.primaryAr && (
        <span
          dir="rtl"
          className="mx-1.5 inline-block font-arabic-uthmani text-lg"
          style={{ color: 'var(--accent-emerald)' }}
        >
          {rule.primaryAr}
        </span>
      )}
      <SecondaryBracketPill textEn={rule.secondaryBracketEn} textAr={rule.secondaryBracketAr} />
      {scholarlyMode === 'full' &&
        rule.footnoteIds?.map((fid, idx) => (
          <FootnoteBadge
            key={fid}
            footnoteId={fid}
            indexNumber={footnoteIndexMap?.[fid] ?? idx + 1}
          />
        ))}
    </span>
  );
}

interface FootnoteListSectionProps {
  footnoteIds: string[];
  title?: string;
  defaultOpen?: boolean;
}

export function FootnoteListSection({
  footnoteIds,
  title = 'Scholarly Footnotes & Source Citations',
  defaultOpen = false,
}: FootnoteListSectionProps) {
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  const [open, setOpen] = useState(defaultOpen);

  const uniqueIds = Array.from(new Set(footnoteIds)).filter((id) => Boolean(SCHOLARLY_FOOTNOTES[id]));
  if (scholarlyMode === 'primary_only' || uniqueIds.length === 0) return null;

  return (
    <div
      className="mt-4 rounded-xl border"
      style={{
        backgroundColor: 'var(--bg-well)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold cursor-pointer"
        style={{ color: 'var(--ink-secondary)' }}
      >
        <span className="inline-flex items-center gap-2">
          <BookMarked className="h-3.5 w-3.5" style={{ color: 'var(--accent-emerald)' }} />
          {title} ({uniqueIds.length})
        </span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {open && (
        <div
          className="space-y-3 border-t px-3.5 py-3 text-xs"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {uniqueIds.map((id, i) => {
            const fn = SCHOLARLY_FOOTNOTES[id];
            const badge = CATEGORY_BADGES[fn.category];
            return (
              <div key={id} className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold"
                    style={{
                      backgroundColor: 'var(--accent-emerald-soft)',
                      color: 'var(--footnote-ink)',
                    }}
                  >
                    {i + 1}
                  </span>
                  <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {fn.label}
                  </span>
                  <span
                    className="rounded px-1.5 py-0.5 text-[10px] font-medium"
                    style={{ color: badge.tone, backgroundColor: badge.bg }}
                  >
                    {badge.label}
                  </span>
                </div>
                <p className="pl-7 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {fn.textEn}
                </p>
                {fn.arabicQuote && (
                  <p
                    dir="rtl"
                    className="ml-7 rounded-lg px-2.5 py-1.5 text-right font-arabic-uthmani text-base"
                    style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)' }}
                  >
                    {fn.arabicQuote}
                  </p>
                )}
                <p className="pl-7 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  Source: {fn.sourceCitation}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
