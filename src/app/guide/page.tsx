'use client';

import { useEffect, useState } from 'react';
import {
  BookMarked,
  ChevronDown,
  ChevronUp,
  Compass,
  GitBranch,
  UserCheck,
} from 'lucide-react';
import {
  IMAM_NAFI_BIO,
  IMAM_QALOON_BIO,
  PROPHET_TO_SHATIBIYYAH_ISNAD,
  type ScholarProfile,
} from '@/data/biographies';
import {
  QALOON_DIACRITIC_LEGEND,
  RECITATION_GUIDE_CHAPTERS,
  type GuideChapter,
} from '@/data/recitation-guide';
import {
  FootnoteBadge,
  FootnoteListSection,
  ScholarlyAnnotation,
  SecondaryBracketPill,
} from '@/components/scholarly/ScholarlyAnnotation';
import { useCourseStore } from '@/store/use-course-store';

function collectProfileFootnotes(profile: ScholarProfile): string[] {
  return [
    ...profile.quickFacts.flatMap((q) => q.footnoteIds ?? []),
    ...profile.sections.flatMap((s) => s.paragraphs.flatMap((p) => p.footnoteIds ?? [])),
  ];
}

function collectChapterFootnotes(chapter: GuideChapter): string[] {
  return [
    ...(chapter.overview.footnoteIds ?? []),
    ...chapter.rules.flatMap((r) => r.footnoteIds ?? []),
    ...chapter.examples.flatMap((e) => e.footnoteIds ?? []),
    ...(chapter.exceptions?.flatMap((x) => x.footnoteIds ?? []) ?? []),
  ];
}

function ScholarBioCard({ profile }: { profile: ScholarProfile }) {
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  const fns = collectProfileFootnotes(profile);
  const fnMap = Object.fromEntries(Array.from(new Set(fns)).map((id, idx) => [id, idx + 1]));

  return (
    <article id={`bio-${profile.id}`} className="academy-card rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
            <span className="uppercase tracking-wider text-[var(--accent-emerald)]">
              {profile.id === 'nafi' ? 'The Imam · Al-Qira\'ah' : 'The Rawi · Ar-Riwayah'}
            </span>
            <span>·</span>
            <span>
              {profile.bornHijri} – {profile.diedHijri}
            </span>
            {profile.diedBracket && <SecondaryBracketPill textEn={profile.diedBracket} />}
          </div>

          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]">
              {profile.nameEn}
            </h2>
            <span dir="rtl" className="font-arabic-uthmani text-xl text-[var(--accent-emerald)]">
              {profile.nameAr}
            </span>
          </div>

          <p className="text-xs text-[var(--ink-muted)]">
            {profile.fullNameEn} · Kunyah: {profile.kunyahEn} ({profile.kunyahAr})
          </p>
          <p className="pt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {profile.tagline}
          </p>
        </div>

        <div
          dir="rtl"
          className="flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-xl border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] self-start"
          title="Shatibiyyah letter code (Ramz)"
        >
          <span className="font-arabic-uthmani text-2xl leading-none">{profile.ramz}</span>
          <span dir="ltr" className="text-[9px] font-bold uppercase tracking-wider mt-0.5">
            Ramz
          </span>
        </div>
      </div>

      {/* Hairline Key Facts Grid */}
      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 border-b border-[var(--border-subtle)] pb-5 text-xs">
        {profile.quickFacts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              {fact.label}
            </dt>
            <dd className="mt-0.5 font-semibold text-[var(--ink-primary)]">
              {fact.value}
              <SecondaryBracketPill textEn={fact.bracket} />
              {scholarlyMode === 'full' &&
                fact.footnoteIds?.map((fid) => (
                  <FootnoteBadge key={fid} footnoteId={fid} indexNumber={fnMap[fid]} />
                ))}
            </dd>
          </div>
        ))}
      </dl>

      {/* Editorial Narrative */}
      <div className="space-y-5">
        {profile.sections.map((sec) => (
          <section key={sec.id} className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-bold text-[var(--ink-primary)]">{sec.heading}</h3>
              <span dir="rtl" className="font-arabic-classical text-xs text-[var(--ink-muted)]">
                {sec.headingAr}
              </span>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {sec.paragraphs.map((p, i) => (
                <p key={i}>
                  <ScholarlyAnnotation rule={p} footnoteIndexMap={fnMap} />
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <FootnoteListSection
        footnoteIds={fns}
        title={`${profile.nameEn} — Historical Sources & Footnotes`}
      />
    </article>
  );
}

export default function GuidePage() {
  const [sectionTab, setSectionTab] = useState<'biographies' | 'recitation_guide'>('biographies');
  const [legendOpen, setLegendOpen] = useState(false);
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  useEffect(() => {
    setActiveContext({ page: 'guide' });
  }, [setActiveContext]);

  return (
    <div className="space-y-6">
      {/* Clean Page Header & Segmented Switcher */}
      <header className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
              Tariq al-Shatibiyyah · Scholarly Handbook
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink-primary)]">
              Biographies &amp; Recitation Guide
            </h1>
            <p className="mt-1 text-sm text-[var(--ink-secondary)] max-w-2xl">
              Primary text follows <em>al-muqaddam fi al-ada&apos;</em>; secondary <em>Shatibiyyah</em> faces appear inline in{' '}
              <span className="rounded bg-[var(--bracket-bg)] px-1 py-0.5 font-medium text-[var(--bracket-ink)]">
                [brackets]
              </span>{' '}
              with clickable scholarly footnotes.
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-1">
          <button
            type="button"
            onClick={() => setSectionTab('biographies')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              sectionTab === 'biographies'
                ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            Biographies &amp; Isnad
          </button>
          <button
            type="button"
            onClick={() => setSectionTab('recitation_guide')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              sectionTab === 'recitation_guide'
                ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" />
            15-Chapter Recitation Guide
          </button>
        </div>
      </header>

      {/* TAB 1: BIOGRAPHIES & ISNAD */}
      {sectionTab === 'biographies' && (
        <div className="space-y-6">
          <ScholarBioCard profile={IMAM_NAFI_BIO} />
          <ScholarBioCard profile={IMAM_QALOON_BIO} />

          {/* Clean Hairline Golden Isnad */}
          <section className="academy-card rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-[var(--accent-emerald)]" />
                <h2 className="text-lg font-extrabold text-[var(--ink-primary)]">
                  Unbroken Isnad to Tariq al-Shatibiyyah
                </h2>
              </div>
              <FootnoteBadge footnoteId="fn-shatibiyyah-path" indexNumber={1} />
            </div>

            <ol className="divide-y divide-[var(--border-subtle)]">
              {PROPHET_TO_SHATIBIYYAH_ISNAD.map((node, idx) => (
                <li key={idx} className="flex items-start gap-3.5 py-3.5">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      node.highlight
                        ? 'bg-[var(--accent-emerald)] text-white'
                        : 'bg-[var(--bg-well)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-bold text-[var(--ink-primary)]">
                          {node.nameEn}
                        </span>
                        {node.years && (
                          <span className="text-xs font-semibold text-[var(--accent-amber)]">
                            ({node.years})
                          </span>
                        )}
                        <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                          · {node.generation}
                        </span>
                      </div>
                      <span dir="rtl" className="font-arabic-uthmani text-base text-[var(--accent-emerald)]">
                        {node.nameAr}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {node.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <FootnoteListSection footnoteIds={['fn-shatibiyyah-path']} />
          </section>
        </div>
      )}

      {/* TAB 2: COMPLETE 15-CHAPTER RECITATION GUIDE */}
      {sectionTab === 'recitation_guide' && (
        <div className="space-y-5">
          {/* Sleek Single-Row Chapter Navigator + Diacritic Legend Toggle */}
          <div className="academy-card rounded-2xl p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <label
                  htmlFor="guide-chapter-jump"
                  className="text-xs font-bold text-[var(--ink-muted)] whitespace-nowrap"
                >
                  Jump to Chapter:
                </label>
                <select
                  id="guide-chapter-jump"
                  defaultValue=""
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const el = document.getElementById(e.target.value);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="flex-1 min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] outline-none"
                >
                  <option value="" disabled>
                    Select any of the 15 chapters...
                  </option>
                  {RECITATION_GUIDE_CHAPTERS.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Ch. {ch.order} — {ch.title}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => setLegendOpen((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-1.5 text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--accent-emerald-soft)] hover:text-[var(--accent-emerald)] transition cursor-pointer shrink-0"
              >
                <Compass className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                <span>Mushaf Diacritic Legend (7)</span>
                {legendOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            </div>

            {legendOpen && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-[var(--border-subtle)] pt-3">
                {QALOON_DIACRITIC_LEGEND.map((item) => (
                  <div
                    key={item.nameEn}
                    className="flex items-start justify-between gap-3 rounded-xl bg-[var(--bg-well)]/70 p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[var(--ink-primary)]">{item.nameEn}</div>
                      <p className="mt-0.5 leading-relaxed text-[var(--ink-secondary)]">
                        {item.meaning}
                      </p>
                    </div>
                    <span
                      dir="rtl"
                      className="shrink-0 rounded-lg bg-[var(--bg-surface)] px-2.5 py-0.5 font-arabic-uthmani text-lg text-[var(--accent-emerald)]"
                    >
                      {item.exampleAr}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 15 Clean Editorial Chapters */}
          <div className="space-y-5">
            {RECITATION_GUIDE_CHAPTERS.map((ch) => {
              const chFns = collectChapterFootnotes(ch);
              const fnMap = Object.fromEntries(Array.from(new Set(chFns)).map((id, i) => [id, i + 1]));

              return (
                <article
                  key={ch.id}
                  id={ch.id}
                  className="academy-card scroll-mt-18 rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-3.5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[var(--ink-muted)]">
                        <span className="uppercase tracking-wider text-[var(--accent-emerald)]">
                          Chapter {ch.order}
                        </span>
                        {ch.baytRefs && (
                          <>
                            <span>·</span>
                            <span>{ch.baytRefs}</span>
                          </>
                        )}
                      </div>
                      <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-[var(--ink-primary)]">
                        {ch.title}
                      </h2>
                      <p className="mt-0.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                        {ch.subtitle}
                      </p>
                    </div>
                    <div dir="rtl" className="font-arabic-uthmani text-lg text-[var(--accent-emerald)]">
                      {ch.titleAr}
                    </div>
                  </div>

                  {/* Overview */}
                  <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                    <ScholarlyAnnotation rule={ch.overview} footnoteIndexMap={fnMap} />
                  </p>

                  {/* Rules List */}
                  <ul className="space-y-2 border-l-2 border-[var(--accent-emerald-border)] pl-4">
                    {ch.rules.map((r, ri) => (
                      <li
                        key={ri}
                        className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <ScholarlyAnnotation rule={r} footnoteIndexMap={fnMap} />
                      </li>
                    ))}
                  </ul>

                  {/* Clean Hairline Comparison Table */}
                  {ch.examples.length > 0 && (
                    <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-[var(--bg-well)] text-[var(--ink-muted)]">
                            <th className="px-3 py-2 font-bold">Ref</th>
                            <th className="px-3 py-2 font-bold text-right">Hafs</th>
                            <th className="px-3 py-2 font-bold text-right">Qaloon Primary</th>
                            {scholarlyMode === 'full' && (
                              <th className="px-3 py-2 font-bold text-right">[Secondary]</th>
                            )}
                            <th className="px-3 py-2 font-bold">Ruling</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
                          {ch.examples.map((ex, ei) => (
                            <tr key={ei}>
                              <td className="px-3 py-2.5 font-medium whitespace-nowrap text-[var(--ink-muted)]">
                                {ex.ayahRef}
                              </td>
                              <td
                                dir="rtl"
                                className="px-3 py-2.5 text-right font-arabic-uthmani text-lg whitespace-nowrap text-[var(--ink-secondary)]"
                              >
                                {ex.hafsAr}
                              </td>
                              <td
                                dir="rtl"
                                className="px-3 py-2.5 text-right font-arabic-uthmani text-lg whitespace-nowrap text-[var(--accent-emerald)]"
                              >
                                {ex.qaloonPrimaryAr}
                              </td>
                              {scholarlyMode === 'full' && (
                                <td
                                  dir="rtl"
                                  className="px-3 py-2.5 text-right font-arabic-uthmani text-base whitespace-nowrap text-[var(--bracket-ink)]"
                                >
                                  {ex.qaloonSecondaryAr ? `[${ex.qaloonSecondaryAr}]` : '—'}
                                </td>
                              )}
                              <td className="px-3 py-2.5 leading-relaxed text-[var(--ink-primary)]">
                                {ex.ruleSummaryEn}
                                <SecondaryBracketPill textEn={ex.secondaryBracketEn} />
                                {scholarlyMode === 'full' &&
                                  ex.footnoteIds?.map((fid) => (
                                    <FootnoteBadge key={fid} footnoteId={fid} indexNumber={fnMap[fid]} />
                                  ))}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Optional Exceptions */}
                  {ch.exceptions && ch.exceptions.length > 0 && (
                    <div className="space-y-2 pt-1">
                      {ch.exceptionListTitle && (
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                          {ch.exceptionListTitle}
                        </div>
                      )}
                      <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                        {ch.exceptions.map((ex, xi) => (
                          <div key={xi} className="flex flex-wrap items-baseline justify-between gap-2 px-3.5 py-2.5 text-xs">
                            <div className="flex items-baseline gap-2.5">
                              <span dir="rtl" className="font-arabic-uthmani text-lg text-[var(--accent-emerald)]">
                                {ex.arabic}
                              </span>
                              <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                                {ex.ayahRef}
                              </span>
                            </div>
                            <span className="text-[var(--ink-secondary)]">
                              {ex.noteEn}
                              <SecondaryBracketPill textEn={ex.secondaryBracketEn} />
                              {scholarlyMode === 'full' &&
                                ex.footnoteIds?.map((fid) => (
                                  <FootnoteBadge key={fid} footnoteId={fid} indexNumber={fnMap[fid]} />
                                ))}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <FootnoteListSection footnoteIds={chFns} title={`Chapter ${ch.order} Footnotes`} />
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
