'use client';

import { useEffect, useMemo, useState } from 'react';
import { Bookmark, ScrollText, Search } from 'lucide-react';
import { MATN_QALOON } from '@/data/datasets';
import { InteractiveBaytCard } from '@/components/matn/InteractiveBaytCard';
import { useCourseStore } from '@/store/use-course-store';
import type { QaloonMatnCategory } from '@/types/qaloon';
import { normalizeArabicSearch } from '@/lib/arabic';

const CATEGORY_OPTIONS: Array<{ id: QaloonMatnCategory | 'all' | 'bookmarked'; label: string }> = [
  { id: 'all', label: `All (${MATN_QALOON.length})` },
  { id: 'muqaddimah', label: 'Muqaddimah' },
  { id: 'basmalah_mim', label: 'Basmalah & Mim' },
  { id: 'ha_kinayah', label: 'Ha\' al-Kinayah' },
  { id: 'madd_qasr', label: 'Madd & Qasr' },
  { id: 'hamzatayn', label: 'Two Hamzahs' },
  { id: 'hamz_mufrad_naql', label: 'Single Hamzah & Naql' },
  { id: 'idgham_sakt', label: 'Idgham & Sakt' },
  { id: 'imalah_raat', label: 'Imalah & Ra\'at' },
  { id: 'yaat', label: 'Ya\'at (Idafah & Zawa\'id)' },
  { id: 'farsh_key', label: 'Key Qaloon Farsh' },
  { id: 'tahrirat_poetry', label: 'Al-Badri Tahrirat' },
  { id: 'bookmarked', label: 'Bookmarked' },
];

export default function MatnPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<QaloonMatnCategory | 'all' | 'bookmarked'>('all');
  const [limit, setLimit] = useState(30);

  const bookmarkedBaytIds = useCourseStore((s) => s.bookmarkedBaytIds);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  useEffect(() => {
    setActiveContext({ page: 'matn' });
  }, [setActiveContext]);

  const filtered = useMemo(() => {
    const q = normalizeArabicSearch(search);
    return MATN_QALOON.filter((b) => {
      if (category === 'bookmarked' && !bookmarkedBaytIds.includes(b.id)) return false;
      if (category !== 'all' && category !== 'bookmarked' && b.category !== category) return false;
      if (q) {
        const hay = normalizeArabicSearch(
          `${b.baytNumber} ${b.chapterEn} ${b.chapterAr} ${b.sadr} ${b.ajuz} ${b.qaloonTakeaway} ${b.sharhEn}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, category, bookmarkedBaytIds]);

  const visible = filtered.slice(0, limit);

  return (
    <div className="space-y-6">
      <section className="academy-card rounded-2xl p-5 sm:p-6">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
          style={{ backgroundColor: 'var(--accent-purple-soft)', color: 'var(--accent-purple)' }}
        >
          <ScrollText className="h-3.5 w-3.5" /> Hirz al-Amani · Qaloon Curated Corpus
        </span>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
          Qaloon-Focused Matn al-Shatibiyyah ({MATN_QALOON.length} Abyat)
        </h1>
        <p className="mt-1 text-xs sm:text-sm max-w-2xl leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Every canonical Usul bayt governing Imam Nafi&apos; (أ) and Imam Qaloon (ب), curated key Farsh verses, and al-&apos;Allamah al-Badri&apos;s 4-bayt Tahrirat poem on <em>at-Tawrah</em>—with clickable Rumuz highlights and collapsible Arabic Sharh.
        </p>

        <div className="mt-4 relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
            style={{ color: 'var(--ink-muted)' }}
          />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setLimit(30);
            }}
            placeholder="Search bayt #, Arabic text, or rule..."
            className="w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none"
            style={{
              backgroundColor: 'var(--bg-well)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORY_OPTIONS.map((opt) => {
            const active = category === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setCategory(opt.id);
                  setLimit(30);
                }}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-emerald)' : 'var(--bg-well)',
                  color: active ? '#ffffff' : 'var(--ink-secondary)',
                }}
              >
                {opt.id === 'bookmarked' && <Bookmark className="h-3 w-3" />}
                {opt.label}
                {opt.id === 'bookmarked' ? ` (${bookmarkedBaytIds.length})` : ''}
              </button>
            );
          })}
        </div>
      </section>

      <div className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
        Showing {visible.length} of {filtered.length} abyat
      </div>

      {visible.length === 0 ? (
        <div className="academy-card rounded-2xl p-8 text-center text-sm" style={{ color: 'var(--ink-secondary)' }}>
          No abyat match your current search or filter.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((bayt) => (
            <InteractiveBaytCard key={bayt.id} bayt={bayt} />
          ))}
        </div>
      )}

      {limit < filtered.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setLimit((n) => n + 30)}
            className="rounded-xl border px-5 py-2.5 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            Show More Abyat ({filtered.length - limit} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
