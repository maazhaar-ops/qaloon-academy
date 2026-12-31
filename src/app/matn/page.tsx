'use client';

import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Search } from 'lucide-react';
import { MATN_QALOON } from '@/data/datasets';
import { InteractiveBaytCard } from '@/components/matn/InteractiveBaytCard';
import { useCourseStore } from '@/store/use-course-store';
import type { QaloonMatnCategory } from '@/types/qaloon';
import { normalizeArabicSearch } from '@/lib/arabic';

const CATEGORY_OPTIONS: Array<{ id: QaloonMatnCategory | 'all'; label: string }> = [
  { id: 'all', label: `All Chapters (${MATN_QALOON.length})` },
  { id: 'muqaddimah', label: 'Muqaddimah (Nafi\' & Qaloon)' },
  { id: 'basmalah_mim', label: 'Basmalah & Mim al-Jam\'' },
  { id: 'ha_kinayah', label: 'Ha\' al-Kinayah' },
  { id: 'madd_qasr', label: 'Madd & Qasr' },
  { id: 'hamzatayn', label: 'Two Hamzahs (1 & 2 Words)' },
  { id: 'hamz_mufrad_naql', label: 'Single Hamzah & Naql' },
  { id: 'idgham_sakt', label: 'Idgham & Sakt' },
  { id: 'imalah_raat', label: 'Imalah & Ra\'at' },
  { id: 'yaat', label: 'Ya\'at (Idafah & Zawa\'id)' },
  { id: 'farsh_key', label: 'Key Qaloon Farsh' },
  { id: 'tahrirat_poetry', label: 'Al-Badri Tahrirat Poem' },
];

export default function MatnPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<QaloonMatnCategory | 'all'>('all');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [limit, setLimit] = useState(30);

  const bookmarkedBaytIds = useCourseStore((s) => s.bookmarkedBaytIds);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  useEffect(() => {
    setActiveContext({ page: 'matn' });
  }, [setActiveContext]);

  const filtered = useMemo(() => {
    const q = normalizeArabicSearch(search);
    return MATN_QALOON.filter((b) => {
      if (bookmarkedOnly && !bookmarkedBaytIds.includes(b.id)) return false;
      if (category !== 'all' && b.category !== category) return false;
      if (q) {
        const hay = normalizeArabicSearch(
          `${b.baytNumber} ${b.chapterEn} ${b.chapterAr} ${b.sadr} ${b.ajuz} ${b.qaloonTakeaway} ${b.sharhEn}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, category, bookmarkedOnly, bookmarkedBaytIds]);

  const visible = filtered.slice(0, limit);

  return (
    <div className="space-y-5">
      <header className="space-y-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
            Hirz al-Amani · Curated for Imam Qaloon
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink-primary)]">
            Qaloon Matn al-Shatibiyyah ({MATN_QALOON.length} Abyat)
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Canonical Usul &amp; key Farsh lines governing Imam Nafi&apos; (أ) and Qaloon (ب), plus al-Badri&apos;s <em>at-Tawrah</em> Tahrirat verses.
          </p>
        </div>

        {/* Clean Single-Row Toolbar */}
        <div className="academy-card rounded-2xl p-3.5 flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ink-muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setLimit(30);
              }}
              placeholder="Search bayt #, Arabic text, or rule..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] py-2 pl-9 pr-3 text-xs sm:text-sm text-[var(--ink-primary)] outline-none"
            />
          </div>

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as QaloonMatnCategory | 'all');
              setLimit(30);
            }}
            aria-label="Filter Matn chapter"
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-2 text-xs sm:text-sm font-semibold text-[var(--ink-primary)] outline-none"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setBookmarkedOnly((v) => !v);
              setLimit(30);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition cursor-pointer shrink-0 ${
              bookmarkedOnly
                ? 'border-[var(--accent-amber)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-well)] text-[var(--ink-secondary)]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>Saved ({bookmarkedBaytIds.length})</span>
          </button>
        </div>
      </header>

      <div className="text-xs font-medium text-[var(--ink-muted)]">
        Showing {visible.length} of {filtered.length} abyat
      </div>

      {visible.length === 0 ? (
        <div className="academy-card rounded-2xl p-8 text-center text-sm text-[var(--ink-secondary)]">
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
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setLimit((n) => n + 30)}
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--bg-well)] cursor-pointer"
          >
            Show More ({filtered.length - limit} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
