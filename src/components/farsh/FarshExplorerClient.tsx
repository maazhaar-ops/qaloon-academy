'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Filter,
  Hash,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  FARSH_ENTRIES,
  FARSH_SURAHS,
  TAFARRUDAT_34,
  VERSE_COUNTS_META,
} from '@/data/datasets';
import { QALOON_SAJDAHS_11 } from '@/data/recitation-guide';
import { useCourseStore } from '@/store/use-course-store';
import {
  FootnoteBadge,
  FootnoteListSection,
  SecondaryBracketPill,
} from '@/components/scholarly/ScholarlyAnnotation';
import type { FarshRuleCategory } from '@/types/qaloon';
import { cn } from '@/lib/cn';
import { normalizeArabicSearch } from '@/lib/arabic';

const CATEGORY_LABELS: Record<FarshRuleCategory | 'all', string> = {
  all: 'All Categories',
  specific_farsh: 'Surah-Specific Farsh',
  recurring_farsh: 'Recurring Farsh',
  huwa_hiya: 'وَهْوَ / وَهْيَ',
  yaat_idafah: 'Ya\'at al-Idafah',
  yaat_zawaid: 'Ya\'at al-Zawa\'id',
  hamzatayn_one: '2 Hamzahs (1 Word)',
  hamzatayn_two: '2 Hamzahs (2 Words)',
  hamz_mufrad: 'Single Hamzah',
  naql: 'Naql',
  idgham_sakt: 'Idgham & Sakt',
  imalah_taqlil: 'Imalah & Taqlil',
  ha_al_kinayah: 'Ha\' al-Kinayah',
  madd_ana: 'Madd & أَنَا',
  iltiqa_sakinayn: 'Iltiqa\' al-Sakinayn',
  mim_al_jam: 'Mim al-Jam\'',
  tafarrud: 'Tafarrudat',
};

const PAGE_SIZE = 40;

export function FarshExplorerClient() {
  const [subTab, setSubTab] = useState<'words' | 'verse_counts' | 'tafarrudat'>('words');
  const [search, setSearch] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<number>(0);
  const [category, setCategory] = useState<FarshRuleCategory | 'all'>('all');
  const [khulfOnly, setKhulfOnly] = useState(false);
  const [tafarrudOnly, setTafarrudOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [vcSearch, setVcSearch] = useState('');
  const [vcFilter, setVcFilter] = useState<'all' | 'kufi_only' | 'madani1_only'>('all');

  const verseNumbering = useCourseStore((s) => s.verseNumbering);
  const setVerseNumbering = useCourseStore((s) => s.setVerseNumbering);
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  const bookmarkedFarshIds = useCourseStore((s) => s.bookmarkedFarshIds);
  const toggleBookmarkFarsh = useCourseStore((s) => s.toggleBookmarkFarsh);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  useEffect(() => {
    setActiveContext({
      page: 'farsh',
      surahNumber: selectedSurah || undefined,
    });
  }, [selectedSurah, setActiveContext]);

  const filteredWords = useMemo(() => {
    const q = normalizeArabicSearch(search);
    return FARSH_ENTRIES.filter((entry) => {
      if (selectedSurah > 0 && entry.surahNumber !== selectedSurah) return false;
      if (category !== 'all' && entry.category !== category) return false;
      if (khulfOnly && !entry.isKhulf) return false;
      if (tafarrudOnly && !entry.isTafarrud) return false;
      if (bookmarkedOnly && !bookmarkedFarshIds.includes(entry.id)) return false;
      if (q) {
        const hay = normalizeArabicSearch(
          `${entry.surahNameEn} ${entry.surahNameAr} ${entry.surahNumber}:${entry.ayahKufi} ${entry.surahNumber}:${entry.ayahMadani1} ${entry.hafsAr} ${entry.qaloonAr} ${entry.explanationAr} ${entry.explanationEn}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, selectedSurah, category, khulfOnly, tafarrudOnly, bookmarkedOnly, bookmarkedFarshIds]);

  const activeSurahMeta = useMemo(
    () => (selectedSurah > 0 ? FARSH_SURAHS.find((s) => s.surahNumber === selectedSurah) : null),
    [selectedSurah]
  );

  const filteredDiffs = useMemo(() => {
    const q = normalizeArabicSearch(vcSearch);
    return VERSE_COUNTS_META.diffs.filter((d) => {
      if (vcFilter !== 'all' && d.countedBy !== vcFilter) return false;
      if (q) {
        const hay = normalizeArabicSearch(
          `${d.surahNumber} ${d.surahNameEn} ${d.surahNameAr} ${d.verseHeadAr}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [vcSearch, vcFilter]);

  const displayedWords = filteredWords.slice(0, visibleCount);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="academy-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
              style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
            >
              Complete 114-Surah Farsh Database
            </span>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Farsh al-Huruf, Verse Counts &amp; 34 Tafarrudat
            </h1>
            <p className="mt-1 text-xs sm:text-sm max-w-2xl leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Search all <strong>{FARSH_ENTRIES.length.toLocaleString()}</strong> Shatibiyyah Farsh entries from Surah al-Fatihah to Surah an-Nas (verified from Dr. Damrah&apos;s <em>Al-Jisr al-Ma&apos;mun</em>), toggle dynamically between <strong>Kufi (6,236)</strong> and <strong>Madani I (6,214)</strong> ayah numbers, and explore all 34 unique readings &amp; 11 Sajdahs.
            </p>
          </div>

          {/* Kufi vs Madani I Toggle */}
          <div
            className="rounded-xl border p-1.5 flex items-center gap-1 shrink-0"
            style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() => setVerseNumbering('kufi')}
              className="rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer"
              style={{
                backgroundColor: verseNumbering === 'kufi' ? 'var(--accent-emerald)' : 'transparent',
                color: verseNumbering === 'kufi' ? '#ffffff' : 'var(--ink-secondary)',
              }}
            >
              Kufi ({VERSE_COUNTS_META.kufiTotal.toLocaleString()})
            </button>
            <button
              type="button"
              onClick={() => setVerseNumbering('madani1')}
              className="rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer"
              style={{
                backgroundColor: verseNumbering === 'madani1' ? 'var(--accent-emerald)' : 'transparent',
                color: verseNumbering === 'madani1' ? '#ffffff' : 'var(--ink-secondary)',
              }}
            >
              Madani I ({VERSE_COUNTS_META.madani1Total.toLocaleString()})
            </button>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
          {[
            { id: 'words', label: `114-Surah Comparator (${FARSH_ENTRIES.length})`, icon: BookOpen },
            { id: 'verse_counts', label: `Kufi vs. Madani I (${VERSE_COUNTS_META.diffs.length} Diffs)`, icon: Hash },
            { id: 'tafarrudat', label: `34 Tafarrudat & 11 Sajdahs`, icon: Star },
          ].map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id as 'words' | 'verse_counts' | 'tafarrudat')}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-emerald)' : 'var(--bg-well)',
                  color: active ? '#ffffff' : 'var(--ink-secondary)',
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: 114-SURAH FARSH COMPARATOR */}
      {subTab === 'words' && (
        <div className="space-y-4">
          {/* Search & Filters */}
          <div className="academy-card rounded-2xl p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="relative md:col-span-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
                  style={{ color: 'var(--ink-muted)' }}
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder="Search Arabic, Surah, 2:186..."
                  className="w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--bg-well)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                />
              </div>

              <select
                value={selectedSurah}
                onChange={(e) => {
                  setSelectedSurah(Number(e.target.value));
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Filter by Surah"
                className="rounded-xl border px-3 py-2 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-well)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <option value={0}>All 114 Surahs ({FARSH_ENTRIES.length} entries)</option>
                {FARSH_SURAHS.map((s) => (
                  <option key={s.surahNumber} value={s.surahNumber}>
                    {s.surahNumber}. {s.nameEn} ({s.nameAr}) — {s.farshCount}
                  </option>
                ))}
              </select>

              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as FarshRuleCategory | 'all');
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Filter by rule category"
                className="rounded-xl border px-3 py-2 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-well)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                {Object.entries(CATEGORY_LABELS).map(([k, lbl]) => (
                  <option key={k} value={k}>
                    {lbl}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  <Filter className="h-3.5 w-3.5" /> Filters:
                </span>
                {[
                  { label: 'Khulf (2+ Faces) Only', active: khulfOnly, toggle: () => setKhulfOnly((v) => !v) },
                  { label: 'Tafarrudat Only', active: tafarrudOnly, toggle: () => setTafarrudOnly((v) => !v) },
                  { label: `Bookmarked (${bookmarkedFarshIds.length})`, active: bookmarkedOnly, toggle: () => setBookmarkedOnly((v) => !v) },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      chip.toggle();
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className="rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: chip.active ? 'var(--accent-amber-soft)' : 'var(--bg-well)',
                      color: chip.active ? 'var(--accent-amber)' : 'var(--ink-secondary)',
                      border: `1px solid ${chip.active ? 'var(--accent-amber-border)' : 'var(--border-subtle)'}`,
                    }}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
              <div className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Showing {displayedWords.length} of {filteredWords.length} matches
              </div>
            </div>
          </div>

          {/* Active Surah Zero-Khilaf Banner (if applicable) */}
          {activeSurahMeta && (
            <div
              className="rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs"
              style={{ backgroundColor: 'var(--accent-emerald-soft)', borderColor: 'var(--accent-emerald-border)' }}
            >
              <div>
                <strong style={{ color: 'var(--accent-emerald)' }}>
                  Surah {activeSurahMeta.surahNumber}: {activeSurahMeta.nameEn} ({activeSurahMeta.nameAr})
                </strong>{' '}
                <span style={{ color: 'var(--ink-secondary)' }}>
                  — Kufi: {activeSurahMeta.kufiCount} ayahs · Madani I: {activeSurahMeta.madani1Count} ayahs · {activeSurahMeta.farshCount} Farsh entries
                </span>
              </div>
              {activeSurahMeta.hasNoKhilaf && (
                <span className="font-bold" style={{ color: 'var(--accent-emerald)' }}>
                  No word-specific Farsh differences from Hafs (Usul rules only!)
                </span>
              )}
            </div>
          )}

          {/* Entries Grid */}
          {displayedWords.length === 0 ? (
            <div className="academy-card rounded-2xl p-8 text-center text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {activeSurahMeta?.hasNoKhilaf
                ? `Surah ${activeSurahMeta.nameEn} has zero word-specific Farsh differences from Hafs — only Qaloon's general Usul (such as Mim al-Jam' and Madd Munfasil) apply.`
                : 'No Farsh entries match your current filters.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {displayedWords.map((entry) => {
                const isSaved = bookmarkedFarshIds.includes(entry.id);
                const primaryAyah = verseNumbering === 'kufi' ? entry.ayahKufi : entry.ayahMadani1;
                const altAyah = verseNumbering === 'kufi' ? entry.ayahMadani1 : entry.ayahKufi;
                const ayahDiffers = entry.ayahKufi !== entry.ayahMadani1;

                return (
                  <article key={entry.id} className="academy-card rounded-2xl p-4 flex flex-col justify-between gap-2.5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="rounded-lg px-2 py-0.5 text-[11px] font-bold"
                            style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
                          >
                            {entry.surahNameEn} {entry.surahNumber}:{primaryAyah}
                          </span>
                          {ayahDiffers && (
                            <span
                              className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
                              style={{ backgroundColor: 'var(--accent-sky-soft)', color: 'var(--accent-sky)' }}
                              title="Corresponding verse number in the other counting system"
                            >
                              {verseNumbering === 'kufi' ? `Madani I: ${altAyah}` : `Kufi: ${altAyah}`}
                            </span>
                          )}
                          {entry.isKhulf && (
                            <span
                              className="rounded-md px-1.5 py-0.5 text-[10px] font-bold"
                              style={{ backgroundColor: 'var(--bracket-bg)', color: 'var(--bracket-ink)' }}
                            >
                              Khulf
                            </span>
                          )}
                          {entry.isTafarrud && (
                            <span
                              className="rounded-md px-1.5 py-0.5 text-[10px] font-bold"
                              style={{ backgroundColor: 'var(--accent-purple-soft)', color: 'var(--accent-purple)' }}
                            >
                              Tafarrud
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleBookmarkFarsh(entry.id)}
                          aria-label={isSaved ? 'Remove Farsh bookmark' : 'Bookmark Farsh entry'}
                          className="rounded-lg p-1 cursor-pointer"
                          style={{
                            color: isSaved ? 'var(--accent-amber)' : 'var(--ink-muted)',
                            backgroundColor: isSaved ? 'var(--accent-amber-soft)' : 'transparent',
                          }}
                        >
                          <Bookmark className={cn('h-4 w-4', isSaved && 'fill-current')} />
                        </button>
                      </div>

                      {/* Side-by-Side Hafs vs Qaloon Arabic */}
                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                        <div
                          className="rounded-xl border p-2.5 text-center"
                          style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
                        >
                          <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                            Hafs
                          </div>
                          <div dir="rtl" className="mt-1 font-arabic-uthmani text-xl" style={{ color: 'var(--ink-secondary)' }}>
                            {entry.hafsAr}
                          </div>
                        </div>
                        <div
                          className="rounded-xl border p-2.5 text-center"
                          style={{ backgroundColor: 'var(--accent-emerald-soft)', borderColor: 'var(--accent-emerald-border)' }}
                        >
                          <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent-emerald)' }}>
                            Qaloon
                          </div>
                          <div dir="rtl" className="mt-1 font-arabic-uthmani text-xl" style={{ color: 'var(--ink-primary)' }}>
                            {entry.qaloonAr}
                          </div>
                        </div>
                      </div>

                      <p
                        dir="rtl"
                        className="mt-2 text-right font-arabic-classical text-sm leading-relaxed"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {entry.explanationAr}
                      </p>
                      <div className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {entry.explanationEn}
                        <SecondaryBracketPill textEn={entry.secondaryBracketEn} />
                        {scholarlyMode === 'full' &&
                          entry.footnoteIds?.map((fid, i) => (
                            <FootnoteBadge key={fid} footnoteId={fid} indexNumber={i + 1} />
                          ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {visibleCount < filteredWords.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-xl border px-5 py-2.5 text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              >
                Load More ({filteredWords.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: KUFI VS MADANI I (136 DIFFS) */}
      {subTab === 'verse_counts' && (
        <div className="space-y-4">
          <div className="academy-card rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
                  All {VERSE_COUNTS_META.diffs.length} Verse-Head Differences: Kufi (6,236) vs. Madani I (6,214)
                </h2>
                <p className="text-xs leading-relaxed mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  Narrated from Imam Nafi&apos; via Abu Ja&apos;far (Al-&apos;Add al-Madani al-Awwal, 6,214 ayahs). Note: Dr. al-Qasim&apos;s Qaloon tables use Madani II (Al-Madani al-Akhir, also 6,214 ayahs, differing slightly at a handful of internal breaks).
                </p>
              </div>
              <FootnoteBadge footnoteId="fn-madani-verse-counts" indexNumber={1} />
            </div>

            <div className="flex flex-wrap gap-2">
              <input
                type="search"
                value={vcSearch}
                onChange={(e) => setVcSearch(e.target.value)}
                placeholder="Filter by Surah or Arabic verse head..."
                className="flex-1 min-w-[200px] rounded-xl border px-3 py-2 text-xs sm:text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-well)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              />
              {[
                { id: 'all', label: `All (${VERSE_COUNTS_META.diffs.length})` },
                { id: 'kufi_only', label: 'Counted by Kufi Only' },
                { id: 'madani1_only', label: 'Counted by Madani I Only' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setVcFilter(btn.id as 'all' | 'kufi_only' | 'madani1_only')}
                  className="rounded-xl px-3 py-2 text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor: vcFilter === btn.id ? 'var(--accent-emerald)' : 'var(--bg-well)',
                    color: vcFilter === btn.id ? '#ffffff' : 'var(--ink-secondary)',
                  }}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border-subtle)' }}>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-well)', color: 'var(--ink-secondary)' }}>
                    <th className="px-3 py-2.5 font-bold">Surah</th>
                    <th className="px-3 py-2.5 font-bold text-right">Verse Head (رأس الآية)</th>
                    <th className="px-3 py-2.5 font-bold">Counted By</th>
                    <th className="px-3 py-2.5 font-bold">Ayah #</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                  {filteredDiffs.map((d) => (
                    <tr key={d.id} style={{ backgroundColor: 'var(--bg-surface)' }}>
                      <td className="px-3 py-2.5 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                        {d.surahNumber}. {d.surahNameEn}
                      </td>
                      <td dir="rtl" className="px-3 py-2.5 text-right font-arabic-uthmani text-base" style={{ color: 'var(--ink-primary)' }}>
                        {d.verseHeadAr}
                      </td>
                      <td className="px-3 py-2.5">
                        <span
                          className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                          style={{
                            backgroundColor:
                              d.countedBy === 'madani1_only'
                                ? 'var(--accent-emerald-soft)'
                                : 'var(--accent-amber-soft)',
                            color:
                              d.countedBy === 'madani1_only'
                                ? 'var(--accent-emerald)'
                                : 'var(--accent-amber)',
                          }}
                        >
                          {d.countedBy === 'madani1_only' ? 'Madani I Only' : 'Kufi Only'}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                        {d.kufiNumber ? `Kufi #${d.kufiNumber}` : ''}
                        {d.madani1Number ? `Madani I #${d.madani1Number}` : ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <FootnoteListSection footnoteIds={['fn-madani-verse-counts']} defaultOpen />
          </div>
        </div>
      )}

      {/* TAB 3: 34 TAFARRUDAT & 11 SAJDAHS */}
      {subTab === 'tafarrudat' && (
        <div className="space-y-6">
          <section className="academy-card rounded-2xl p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" style={{ color: 'var(--accent-purple)' }} />
              <h2 className="text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
                The {TAFARRUDAT_34.length} Unique Readings (Tafarrudat) of Imam Nafi&apos; &amp; Qaloon
              </h2>
            </div>
            <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Readings where Imam Nafi&apos;—or Imam Qaloon specifically—stands uniquely apart among the Seven canonical reciters (from Dr. Damrah&apos;s appendix, pp. 255–257).
            </p>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {TAFARRUDAT_34.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border p-3.5"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold"
                        style={{ backgroundColor: 'var(--accent-purple-soft)', color: 'var(--accent-purple)' }}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                        {item.surahLabelAr} · {item.ayahRef}
                      </span>
                    </div>
                    <span
                      className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase"
                      style={{
                        backgroundColor:
                          item.attributableTo === 'qaloon'
                            ? 'var(--accent-amber-soft)'
                            : 'var(--accent-emerald-soft)',
                        color:
                          item.attributableTo === 'qaloon'
                            ? 'var(--accent-amber)'
                            : 'var(--accent-emerald)',
                      }}
                    >
                      {item.attributableTo === 'qaloon' ? 'Qaloon Alone' : 'Imam Nafi\''}
                    </span>
                  </div>
                  <div
                    dir="rtl"
                    className="mt-2 rounded-lg px-3 py-1.5 text-right font-arabic-uthmani text-xl"
                    style={{ backgroundColor: 'var(--bg-well)', color: 'var(--accent-emerald)' }}
                  >
                    {item.wordAr}
                  </div>
                  <p dir="rtl" className="mt-2 text-right font-arabic-classical text-sm" style={{ color: 'var(--ink-primary)' }}>
                    {item.explanationAr}
                  </p>
                  <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {item.explanationEn}
                    <SecondaryBracketPill textEn={item.secondaryBracketEn} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="academy-card rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
                The 11 Prostration Verses (Sajdat at-Tilawah) in Qaloon&apos;s Mushaf
              </h2>
              <FootnoteBadge footnoteId="fn-sajdahs-11" indexNumber={1} />
            </div>
            <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Following the Madinan tradition, printed Qaloon Mushafs mark 11 Sajdahs (omitting Al-Hajj 2nd, An-Najm, Al-Inshiqaq, and Al-&apos;Alaq).
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border-subtle)' }}>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-well)', color: 'var(--ink-secondary)' }}>
                    <th className="px-3 py-2">#</th>
                    <th className="px-3 py-2">Surah</th>
                    <th className="px-3 py-2">Kufi Ayah</th>
                    <th className="px-3 py-2">Madani I Ayah</th>
                    <th className="px-3 py-2">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                  {QALOON_SAJDAHS_11.map((s) => (
                    <tr key={s.order} style={{ backgroundColor: 'var(--bg-surface)' }}>
                      <td className="px-3 py-2 font-bold" style={{ color: 'var(--accent-emerald)' }}>{s.order}</td>
                      <td className="px-3 py-2 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                        {s.surahNameEn} <span className="font-arabic-classical opacity-75">({s.surahNameAr})</span>
                      </td>
                      <td className="px-3 py-2 font-mono">{s.surahNumber}:{s.ayahKufi}</td>
                      <td className="px-3 py-2 font-mono">{s.surahNumber}:{s.ayahMadani1}</td>
                      <td className="px-3 py-2" style={{ color: 'var(--ink-secondary)' }}>{s.noteEn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <FootnoteListSection footnoteIds={['fn-sajdahs-11']} />
          </section>
        </div>
      )}
    </div>
  );
}
