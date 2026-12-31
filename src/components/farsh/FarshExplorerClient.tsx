'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Hash,
  Search,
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
    <div className="space-y-5">
      {/* Clean Page Header */}
      <header className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
              114 Surahs · {FARSH_ENTRIES.length.toLocaleString()} Shatibiyyah Entries
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink-primary)]">
              Farsh al-Huruf &amp; Verse Counts
            </h1>
          </div>

          {/* Segmented Kufi / Madani I Toggle */}
          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-1 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setVerseNumbering('kufi')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                verseNumbering === 'kufi'
                  ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              Kufi ({VERSE_COUNTS_META.kufiTotal.toLocaleString()})
            </button>
            <button
              type="button"
              onClick={() => setVerseNumbering('madani1')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                verseNumbering === 'madani1'
                  ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              Madani I ({VERSE_COUNTS_META.madani1Total.toLocaleString()})
            </button>
          </div>
        </div>

        {/* Clean Segmented Sub-Tabs */}
        <div className="inline-flex flex-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-1 gap-0.5">
          {[
            { id: 'words', label: '114-Surah Farsh', icon: BookOpen },
            { id: 'verse_counts', label: `Kufi vs. Madani I (${VERSE_COUNTS_META.diffs.length})`, icon: Hash },
            { id: 'tafarrudat', label: '34 Tafarrudat & 11 Sajdahs', icon: Star },
          ].map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id as 'words' | 'verse_counts' | 'tafarrudat')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* TAB 1: 114-SURAH FARSH */}
      {subTab === 'words' && (
        <div className="space-y-4">
          {/* Compact Single-Card Filter Bar */}
          <div className="academy-card rounded-2xl p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ink-muted)]" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder="Search Arabic (e.g. التوراة) or 2:186..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] py-2 pl-9 pr-3 text-xs sm:text-sm text-[var(--ink-primary)] outline-none"
                />
              </div>

              <select
                value={selectedSurah}
                onChange={(e) => {
                  setSelectedSurah(Number(e.target.value));
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Filter by Surah"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-2 text-xs sm:text-sm text-[var(--ink-primary)] outline-none"
              >
                <option value={0}>All 114 Surahs ({FARSH_ENTRIES.length})</option>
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
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-2 text-xs sm:text-sm text-[var(--ink-primary)] outline-none"
              >
                {Object.entries(CATEGORY_LABELS).map(([k, lbl]) => (
                  <option key={k} value={k}>
                    {lbl}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                {[
                  { label: 'Khulf only', active: khulfOnly, toggle: () => setKhulfOnly((v) => !v) },
                  { label: 'Tafarrudat only', active: tafarrudOnly, toggle: () => setTafarrudOnly((v) => !v) },
                  { label: `Saved (${bookmarkedFarshIds.length})`, active: bookmarkedOnly, toggle: () => setBookmarkedOnly((v) => !v) },
                ].map((opt) => (
                  <label key={opt.label} className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-[var(--ink-secondary)]">
                    <input
                      type="checkbox"
                      checked={opt.active}
                      onChange={() => {
                        opt.toggle();
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className="accent-[var(--accent-emerald)]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
              <span className="font-medium text-[var(--ink-muted)]">
                Showing {displayedWords.length} of {filteredWords.length}
              </span>
            </div>
          </div>

          {activeSurahMeta && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--accent-emerald-soft)] px-4 py-2.5 text-xs">
              <span className="font-bold text-[var(--accent-emerald)]">
                Surah {activeSurahMeta.surahNumber}: {activeSurahMeta.nameEn} ({activeSurahMeta.nameAr})
              </span>
              <span className="text-[var(--ink-secondary)]">
                Kufi: {activeSurahMeta.kufiCount} · Madani I: {activeSurahMeta.madani1Count} · {activeSurahMeta.farshCount} Farsh entries
              </span>
            </div>
          )}

          {/* Clean Hairline List Container (Replaces 40 Double-Nested Cards!) */}
          {displayedWords.length === 0 ? (
            <div className="academy-card rounded-2xl p-8 text-center text-sm text-[var(--ink-secondary)]">
              {activeSurahMeta?.hasNoKhilaf
                ? `Surah ${activeSurahMeta.nameEn} has no word-specific Farsh differences from Hafs — only Qaloon's general Usul apply.`
                : 'No Farsh entries match your current filters.'}
            </div>
          ) : (
            <div className="academy-card divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl">
              {displayedWords.map((entry) => {
                const isSaved = bookmarkedFarshIds.includes(entry.id);
                const primaryAyah = verseNumbering === 'kufi' ? entry.ayahKufi : entry.ayahMadani1;
                const altAyah = verseNumbering === 'kufi' ? entry.ayahMadani1 : entry.ayahKufi;
                const ayahDiffers = entry.ayahKufi !== entry.ayahMadani1;

                return (
                  <div
                    key={entry.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 sm:px-5 transition hover:bg-[var(--bg-well)]/35"
                  >
                    {/* Left: Surah/Ayah + Arabic Explanation & English */}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold text-[var(--ink-primary)]">
                          {entry.surahNameEn} {entry.surahNumber}:{primaryAyah}
                        </span>
                        {ayahDiffers && (
                          <span className="text-[11px] text-[var(--ink-muted)]">
                            ({verseNumbering === 'kufi' ? `Madani I: ${altAyah}` : `Kufi: ${altAyah}`})
                          </span>
                        )}
                        {entry.isKhulf && (
                          <span className="text-[10.5px] font-bold text-[var(--bracket-ink)]">
                            · Khulf
                          </span>
                        )}
                        {entry.isTafarrud && (
                          <span className="text-[10.5px] font-bold text-[var(--accent-emerald)]">
                            · Tafarrud
                          </span>
                        )}
                      </div>

                      <p
                        dir="rtl"
                        className="text-right sm:text-left font-arabic-classical text-sm text-[var(--ink-primary)]"
                      >
                        {entry.explanationAr}
                      </p>
                      <div className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {entry.explanationEn}
                        <SecondaryBracketPill textEn={entry.secondaryBracketEn} />
                        {scholarlyMode === 'full' &&
                          entry.footnoteIds?.map((fid, i) => (
                            <FootnoteBadge key={fid} footnoteId={fid} indexNumber={i + 1} />
                          ))}
                      </div>
                    </div>

                    {/* Right: Crisp Side-by-Side Hafs → Qaloon Strip + Bookmark */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <div
                        dir="rtl"
                        className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--bg-well)]/80 px-3.5 py-1.5"
                      >
                        <div className="text-center">
                          <div dir="ltr" className="text-[9px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                            Hafs
                          </div>
                          <div className="font-arabic-uthmani text-lg text-[var(--ink-secondary)]">
                            {entry.hafsAr}
                          </div>
                        </div>
                        <span className="text-xs text-[var(--ink-muted)]">←</span>
                        <div className="text-center">
                          <div dir="ltr" className="text-[9px] font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
                            Qaloon
                          </div>
                          <div className="font-arabic-uthmani text-lg text-[var(--accent-emerald)]">
                            {entry.qaloonAr}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleBookmarkFarsh(entry.id)}
                        aria-label={isSaved ? 'Remove Farsh bookmark' : 'Bookmark Farsh entry'}
                        className="rounded-lg p-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-well)] cursor-pointer"
                        style={isSaved ? { color: 'var(--accent-amber)' } : undefined}
                      >
                        <Bookmark className={cn('h-4 w-4', isSaved && 'fill-current')} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {visibleCount < filteredWords.length && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--bg-well)] cursor-pointer"
              >
                Load More ({filteredWords.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: KUFI VS MADANI I (136 DIFFS) */}
      {subTab === 'verse_counts' && (
        <div className="academy-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-[var(--ink-primary)]">
                All {VERSE_COUNTS_META.diffs.length} Verse-Head Differences (Kufi 6,236 vs. Madani I 6,214)
              </h2>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                Narrated from Imam Nafi&apos; via Abu Ja&apos;far (Al-&apos;Add al-Madani al-Awwal).
              </p>
            </div>
            <FootnoteBadge footnoteId="fn-madani-verse-counts" indexNumber={1} />
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="search"
              value={vcSearch}
              onChange={(e) => setVcSearch(e.target.value)}
              placeholder="Filter by Surah or Arabic verse head..."
              className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-2 text-xs sm:text-sm text-[var(--ink-primary)] outline-none"
            />
            <select
              value={vcFilter}
              onChange={(e) => setVcFilter(e.target.value as 'all' | 'kufi_only' | 'madani1_only')}
              aria-label="Filter verse count school"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-2 text-xs font-bold text-[var(--ink-primary)] outline-none"
            >
              <option value="all">All ({VERSE_COUNTS_META.diffs.length})</option>
              <option value="kufi_only">Counted by Kufi Only</option>
              <option value="madani1_only">Counted by Madani I Only</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[var(--bg-well)] text-[var(--ink-muted)]">
                  <th className="px-3 py-2 font-bold">Surah</th>
                  <th className="px-3 py-2 font-bold text-right">Verse Head</th>
                  <th className="px-3 py-2 font-bold">Counted By</th>
                  <th className="px-3 py-2 font-bold">Ayah #</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
                {filteredDiffs.map((d) => (
                  <tr key={d.id}>
                    <td className="px-3 py-2.5 font-semibold text-[var(--ink-primary)]">
                      {d.surahNumber}. {d.surahNameEn}
                    </td>
                    <td dir="rtl" className="px-3 py-2.5 text-right font-arabic-uthmani text-base text-[var(--ink-primary)]">
                      {d.verseHeadAr}
                    </td>
                    <td className="px-3 py-2.5 font-bold">
                      <span
                        className={
                          d.countedBy === 'madani1_only'
                            ? 'text-[var(--accent-emerald)]'
                            : 'text-[var(--accent-amber)]'
                        }
                      >
                        {d.countedBy === 'madani1_only' ? 'Madani I Only' : 'Kufi Only'}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                      {d.kufiNumber ? `Kufi #${d.kufiNumber}` : ''}
                      {d.madani1Number ? `Madani I #${d.madani1Number}` : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <FootnoteListSection footnoteIds={['fn-madani-verse-counts']} />
        </div>
      )}

      {/* TAB 3: 34 TAFARRUDAT & 11 SAJDAHS */}
      {subTab === 'tafarrudat' && (
        <div className="space-y-6">
          <section className="academy-card overflow-hidden rounded-2xl">
            <div className="border-b border-[var(--border-subtle)] p-5">
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--ink-primary)]">
                The {TAFARRUDAT_34.length} Unique Readings (Tafarrudat) of Imam Nafi&apos; &amp; Qaloon
              </h2>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                Readings unique among the Seven canonical Imams (Dr. Damrah, pp. 255–257).
              </p>
            </div>

            <div className="divide-y divide-[var(--border-subtle)]">
              {TAFARRUDAT_34.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-[var(--ink-muted)]">#{idx + 1}</span>
                      <span className="font-bold text-[var(--ink-primary)]">
                        {item.surahLabelAr} · {item.ayahRef}
                      </span>
                      <span
                        className={`text-[10.5px] font-bold ${
                          item.attributableTo === 'qaloon'
                            ? 'text-[var(--accent-amber)]'
                            : 'text-[var(--accent-emerald)]'
                        }`}
                      >
                        · {item.attributableTo === 'qaloon' ? 'Qaloon Alone' : 'Imam Nafi\''}
                      </span>
                    </div>
                    <p dir="rtl" className="text-right sm:text-left font-arabic-classical text-sm text-[var(--ink-primary)]">
                      {item.explanationAr}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {item.explanationEn}
                      <SecondaryBracketPill textEn={item.secondaryBracketEn} />
                    </p>
                  </div>
                  <div
                    dir="rtl"
                    className="shrink-0 rounded-xl bg-[var(--bg-well)] px-3.5 py-1.5 font-arabic-uthmani text-xl text-[var(--accent-emerald)] self-end sm:self-center"
                  >
                    {item.wordAr}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="academy-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--ink-primary)]">
                The 11 Prostration Verses (Sajdat at-Tilawah)
              </h2>
              <FootnoteBadge footnoteId="fn-sajdahs-11" indexNumber={1} />
            </div>
            <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[var(--bg-well)] text-[var(--ink-muted)]">
                    <th className="px-3 py-2">#</th>
                    <th className="px-3 py-2">Surah</th>
                    <th className="px-3 py-2">Kufi</th>
                    <th className="px-3 py-2">Madani I</th>
                    <th className="px-3 py-2">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  {QALOON_SAJDAHS_11.map((s) => (
                    <tr key={s.order}>
                      <td className="px-3 py-2 font-bold text-[var(--accent-emerald)]">{s.order}</td>
                      <td className="px-3 py-2 font-semibold text-[var(--ink-primary)]">
                        {s.surahNameEn}{' '}
                        <span className="font-arabic-classical text-[var(--ink-muted)]">({s.surahNameAr})</span>
                      </td>
                      <td className="px-3 py-2 font-mono">{s.surahNumber}:{s.ayahKufi}</td>
                      <td className="px-3 py-2 font-mono">{s.surahNumber}:{s.ayahMadani1}</td>
                      <td className="px-3 py-2 text-[var(--ink-secondary)]">{s.noteEn}</td>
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
