'use client';

import { useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import type { QaloonBayt } from '@/types/qaloon';
import { useCourseStore } from '@/store/use-course-store';
import {
  FootnoteBadge,
  SecondaryBracketPill,
} from '@/components/scholarly/ScholarlyAnnotation';
import { cn } from '@/lib/cn';

interface InteractiveBaytCardProps {
  bayt: QaloonBayt;
  compact?: boolean;
}

export function InteractiveBaytCard({ bayt, compact = false }: InteractiveBaytCardProps) {
  const bookmarkedBaytIds = useCourseStore((s) => s.bookmarkedBaytIds);
  const toggleBookmarkBayt = useCourseStore((s) => s.toggleBookmarkBayt);
  const showArabicSharhDefault = useCourseStore((s) => s.showArabicSharh);
  const arabicFontScale = useCourseStore((s) => s.arabicFontScale);
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);

  const [showArabic, setShowArabic] = useState(showArabicSharhDefault);
  const [selectedRamzIdx, setSelectedRamzIdx] = useState<number | null>(null);

  const isBookmarked = bookmarkedBaytIds.includes(bayt.id);
  const arabicTextClass =
    arabicFontScale === 'xl'
      ? 'text-2xl sm:text-[26px]'
      : arabicFontScale === 'md'
        ? 'text-lg sm:text-xl'
        : 'text-xl sm:text-2xl';

  return (
    <article className="academy-card rounded-2xl p-4 sm:p-5 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center rounded-lg px-2 py-0.5 text-xs font-bold"
            style={{
              backgroundColor: 'var(--accent-emerald-soft)',
              color: 'var(--accent-emerald)',
            }}
          >
            {bayt.source === 'al-badri-tahrirat'
              ? `Al-Badri v.${bayt.baytNumber - 1200}`
              : `Bayt ${bayt.baytNumber}`}
          </span>
          <span className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
            {bayt.chapterEn}
          </span>
        </div>

        <button
          type="button"
          onClick={() => toggleBookmarkBayt(bayt.id)}
          aria-label={isBookmarked ? 'Remove bayt bookmark' : 'Bookmark bayt'}
          className="rounded-lg p-1.5 transition-colors cursor-pointer"
          style={{
            backgroundColor: isBookmarked ? 'var(--accent-amber-soft)' : 'var(--bg-well)',
            color: isBookmarked ? 'var(--accent-amber)' : 'var(--ink-muted)',
          }}
        >
          <Bookmark className={cn('h-4 w-4', isBookmarked && 'fill-current')} />
        </button>
      </div>

      {/* Arabic Matn Hemistichs */}
      <div
        dir="rtl"
        className="mt-3 rounded-xl px-4 py-3.5 text-center"
        style={{
          backgroundColor: 'var(--bg-well)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-5 items-center">
          <p className={cn('bayt-arabic font-medium', arabicTextClass)} style={{ color: 'var(--ink-primary)' }}>
            {bayt.sadr}
          </p>
          <p className={cn('bayt-arabic font-medium', arabicTextClass)} style={{ color: 'var(--ink-primary)' }}>
            {bayt.ajuz}
          </p>
        </div>

        {bayt.highlightedRumuz.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 pt-2.5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            {bayt.highlightedRumuz.map((r, idx) => {
              const active = selectedRamzIdx === idx;
              return (
                <button
                  key={`${r.token}-${idx}`}
                  type="button"
                  onClick={() => setSelectedRamzIdx(active ? null : idx)}
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-emerald)' : 'var(--bg-surface)',
                    color: active ? '#ffffff' : 'var(--accent-emerald)',
                    border: '1px solid var(--accent-emerald-border)',
                  }}
                >
                  <span className="font-arabic-uthmani text-sm">{r.token}</span>
                  <span className="opacity-80">({r.ramzCode})</span>
                </button>
              );
            })}
          </div>
        )}

        {selectedRamzIdx !== null && bayt.highlightedRumuz[selectedRamzIdx] && (
          <div
            dir="ltr"
            className="mt-2 rounded-lg px-3 py-1.5 text-left text-xs font-medium"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-secondary)' }}
          >
            <strong style={{ color: 'var(--accent-emerald)' }}>
              {bayt.highlightedRumuz[selectedRamzIdx].ramzCode}:
            </strong>{' '}
            {bayt.highlightedRumuz[selectedRamzIdx].meaningEn}
          </div>
        )}
      </div>

      {/* Qaloon Direct Takeaway */}
      <div
        className="mt-3 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed"
        style={{
          backgroundColor: 'var(--accent-emerald-soft)',
          border: '1px solid var(--accent-emerald-border)',
          color: 'var(--ink-primary)',
        }}
      >
        <div className="flex items-start gap-2">
          <Sparkles
            className="mt-0.5 h-4 w-4 shrink-0"
            style={{ color: 'var(--accent-emerald)' }}
          />
          <div>
            <span className="font-bold mr-1" style={{ color: 'var(--accent-emerald)' }}>
              Qaloon Rule:
            </span>
            <span>{bayt.qaloonTakeaway}</span>
            <SecondaryBracketPill textEn={bayt.secondaryBracketEn} />
            {scholarlyMode === 'full' &&
              bayt.footnoteIds?.map((fid, i) => (
                <FootnoteBadge key={fid} footnoteId={fid} indexNumber={i + 1} />
              ))}
          </div>
        </div>
      </div>

      {/* English Sharh & Collapsible Arabic Sharh */}
      {!compact && bayt.sharhEn && (
        <p className="mt-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {bayt.sharhEn}
        </p>
      )}

      {bayt.sharhAr && (
        <div className="mt-2.5">
          <button
            type="button"
            onClick={() => setShowArabic((v) => !v)}
            className="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
            style={{ color: 'var(--ink-muted)' }}
          >
            {showArabic ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            {showArabic ? 'Hide Arabic Sharh' : 'Show Arabic Sharh (الشرح بالعربية)'}
          </button>
          {showArabic && (
            <p
              dir="rtl"
              className="mt-2 rounded-xl p-3 text-right font-arabic-classical text-base leading-loose"
              style={{
                backgroundColor: 'var(--bg-well)',
                color: 'var(--ink-primary)',
              }}
            >
              {bayt.sharhAr}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
