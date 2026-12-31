'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BookMarked,
  BookOpen,
  Compass,
  GitBranch,
  Layers,
  Sparkles,
  UserCheck,
  Zap,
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
    <article id={`bio-${profile.id}`} className="academy-card rounded-3xl p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
              style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
            >
              {profile.id === 'nafi' ? 'The Imam (Al-Qira\'ah)' : 'The Rawi (Ar-Riwayah)'}
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
              style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
            >
              {profile.bornHijri} – {profile.diedHijri}
            </span>
            {profile.diedBracket && <SecondaryBracketPill textEn={profile.diedBracket} />}
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
            {profile.nameEn}
          </h2>
          <div dir="rtl" className="font-arabic-uthmani text-xl sm:text-2xl" style={{ color: 'var(--accent-emerald)' }}>
            {profile.nameAr}
          </div>
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            {profile.fullNameEn} · Kunyah: {profile.kunyahEn} ({profile.kunyahAr})
          </p>
          <p className="pt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {profile.tagline}
          </p>
        </div>

        <div
          dir="rtl"
          className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border self-start"
          style={{
            backgroundColor: 'var(--accent-emerald-soft)',
            borderColor: 'var(--accent-emerald-border)',
            color: 'var(--accent-emerald)',
          }}
          title="Shatibiyyah letter code (Ramz)"
        >
          <span className="font-arabic-uthmani text-3xl leading-none">{profile.ramz}</span>
          <span dir="ltr" className="text-[9px] font-bold uppercase tracking-wider mt-0.5">
            Ramz
          </span>
        </div>
      </div>

      {/* Quick Facts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {profile.quickFacts.map((fact) => (
          <div
            key={fact.label}
            className="rounded-xl border p-3"
            style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="text-[10.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              {fact.label}
            </div>
            <div className="mt-0.5 text-xs sm:text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
              {fact.value}
              <SecondaryBracketPill textEn={fact.bracket} />
              {scholarlyMode === 'full' &&
                fact.footnoteIds?.map((fid) => (
                  <FootnoteBadge key={fid} footnoteId={fid} indexNumber={fnMap[fid]} />
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Narrative Sections */}
      <div className="space-y-5">
        {profile.sections.map((sec) => (
          <div key={sec.id} className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base sm:text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
                {sec.heading}
              </h3>
              <span dir="rtl" className="font-arabic-classical text-sm font-semibold" style={{ color: 'var(--accent-emerald)' }}>
                {sec.headingAr}
              </span>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {sec.paragraphs.map((p, i) => (
                <p key={i}>
                  <ScholarlyAnnotation rule={p} footnoteIndexMap={fnMap} />
                </p>
              ))}
            </div>
          </div>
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
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  useEffect(() => {
    setActiveContext({ page: 'guide' });
  }, [setActiveContext]);

  return (
    <div className="space-y-6">
      {/* Page Hero */}
      <section className="academy-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
              style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
            >
              <BookOpen className="h-3.5 w-3.5" /> Scholarly Handbook · Tariq al-Shatibiyyah
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Biographies &amp; Complete Recitation Guide of Imam Qaloon
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Primary text presents the foremost accepted recitation (<em>al-muqaddam fi al-ada&apos;</em> from <em>Al-Jisr al-Ma&apos;mun</em> &amp; <em>Jami&apos; al-Manafi&apos;</em>), secondary <em>Shatibiyyah</em> faces appear inline in{' '}
              <span
                className="rounded px-1.5 py-0.5 font-semibold"
                style={{ backgroundColor: 'var(--bracket-bg)', color: 'var(--bracket-ink)' }}
              >
                [gold brackets]
              </span>
              , and scholarly <em>al-Taysir</em> divergences &amp; classical citations sit in clickable superscript footnotes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/crash-course"
              className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold"
              style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
            >
              <Zap className="h-3.5 w-3.5" style={{ color: 'var(--accent-amber)' }} />
              Tahrirat Simulator
            </Link>
            <Link
              href="/farsh"
              className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold"
              style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
            >
              <Layers className="h-3.5 w-3.5" style={{ color: 'var(--accent-emerald)' }} />
              114-Surah Farsh
            </Link>
          </div>
        </div>

        {/* Main Section Switcher */}
        <div className="mt-5 flex flex-wrap gap-2 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            type="button"
            onClick={() => setSectionTab('biographies')}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: sectionTab === 'biographies' ? 'var(--accent-emerald)' : 'var(--bg-well)',
              color: sectionTab === 'biographies' ? '#ffffff' : 'var(--ink-secondary)',
            }}
          >
            <UserCheck className="h-4 w-4" />
            Biographies &amp; Golden Isnad
          </button>
          <button
            type="button"
            onClick={() => setSectionTab('recitation_guide')}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: sectionTab === 'recitation_guide' ? 'var(--accent-emerald)' : 'var(--bg-well)',
              color: sectionTab === 'recitation_guide' ? '#ffffff' : 'var(--ink-secondary)',
            }}
          >
            <BookMarked className="h-4 w-4" />
            Complete 15-Chapter Recitation Guide
          </button>
        </div>
      </section>

      {/* TAB 1: BIOGRAPHIES & ISNAD */}
      {sectionTab === 'biographies' && (
        <div className="space-y-6">
          <ScholarBioCard profile={IMAM_NAFI_BIO} />
          <ScholarBioCard profile={IMAM_QALOON_BIO} />

          {/* Golden Isnad Chain */}
          <section className="academy-card rounded-3xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <GitBranch className="h-5 w-5" style={{ color: 'var(--accent-emerald)' }} />
                <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  Unbroken Isnad: Prophet ﷺ → Nafi&apos; → Qaloon → Tariq al-Shatibiyyah
                </h2>
              </div>
              <FootnoteBadge footnoteId="fn-shatibiyyah-path" indexNumber={1} />
            </div>
            <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              The exclusive transmission chain codified by Imam Abu &apos;Amr al-Dani (<em>al-Taysir</em>) and versified by Imam al-Shatibi (<em>Hirz al-Amani</em>).
            </p>

            <div className="mt-5 space-y-2.5">
              {PROPHET_TO_SHATIBIYYAH_ISNAD.map((node, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 rounded-2xl border p-4"
                  style={{
                    backgroundColor: node.highlight ? 'var(--accent-emerald-soft)' : 'var(--bg-well)',
                    borderColor: node.highlight ? 'var(--accent-emerald-border)' : 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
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
                          className="rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                          style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--accent-emerald)' }}
                        >
                          {node.generation}
                        </span>
                        <span className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                          {node.nameEn}
                        </span>
                        {node.years && (
                          <span className="text-xs font-bold" style={{ color: 'var(--accent-amber)' }}>
                            ({node.years})
                          </span>
                        )}
                      </div>
                      <span dir="rtl" className="font-arabic-uthmani text-base" style={{ color: 'var(--accent-emerald)' }}>
                        {node.nameAr}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {node.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <FootnoteListSection footnoteIds={['fn-shatibiyyah-path']} />
          </section>
        </div>
      )}

      {/* TAB 2: COMPLETE 15-CHAPTER RECITATION GUIDE */}
      {sectionTab === 'recitation_guide' && (
        <div className="space-y-6">
          {/* Diacritic & Mushaf Symbol Legend */}
          <section className="academy-card rounded-2xl p-5">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} />
              <h2 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Qaloon Mushaf Diacritic &amp; Symbol Legend
              </h2>
            </div>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {QALOON_DIACRITIC_LEGEND.map((item) => (
                <div
                  key={item.nameEn}
                  className="rounded-xl border p-3 text-xs"
                  style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {item.nameEn}
                    </span>
                    <span
                      dir="rtl"
                      className="rounded-lg px-2 py-0.5 font-arabic-uthmani text-lg"
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--accent-emerald)' }}
                    >
                      {item.exampleAr}
                    </span>
                  </div>
                  <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.meaning}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Chapter Quick Jump Bar */}
          <nav
            aria-label="Recitation Guide chapters"
            className="academy-card rounded-2xl p-4 flex flex-wrap gap-1.5"
          >
            {RECITATION_GUIDE_CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors hover:opacity-90"
                style={{
                  backgroundColor: 'var(--bg-well)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                {ch.order}. {ch.title.split('(')[0].trim()}
              </a>
            ))}
          </nav>

          {/* All 15 Chapters */}
          <div className="space-y-5">
            {RECITATION_GUIDE_CHAPTERS.map((ch) => {
              const chFns = collectChapterFootnotes(ch);
              const fnMap = Object.fromEntries(Array.from(new Set(chFns)).map((id, i) => [id, i + 1]));

              return (
                <article
                  key={ch.id}
                  id={ch.id}
                  className="academy-card scroll-mt-20 rounded-3xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b pb-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-lg px-2 py-0.5 text-[11px] font-extrabold"
                          style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
                        >
                          Chapter {ch.order}
                        </span>
                        {ch.baytRefs && (
                          <span className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                            {ch.baytRefs}
                          </span>
                        )}
                      </div>
                      <h2 className="mt-1.5 text-lg sm:text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                        {ch.title}
                      </h2>
                      <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {ch.subtitle}
                      </p>
                    </div>
                    <div dir="rtl" className="font-arabic-uthmani text-lg sm:text-xl" style={{ color: 'var(--accent-emerald)' }}>
                      {ch.titleAr}
                    </div>
                  </div>

                  {/* Overview */}
                  <div
                    className="rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed"
                    style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
                  >
                    <ScholarlyAnnotation rule={ch.overview} footnoteIndexMap={fnMap} />
                  </div>

                  {/* Rules List */}
                  <ul className="space-y-2.5">
                    {ch.rules.map((r, ri) => (
                      <li
                        key={ri}
                        className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-emerald)' }} />
                        <div className="min-w-0 flex-1">
                          <ScholarlyAnnotation rule={r} footnoteIndexMap={fnMap} />
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Hafs vs Qaloon Examples Table */}
                  {ch.examples.length > 0 && (
                    <div className="overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border-subtle)' }}>
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr style={{ backgroundColor: 'var(--bg-well)', color: 'var(--ink-secondary)' }}>
                            <th className="px-3 py-2 font-bold">Reference</th>
                            <th className="px-3 py-2 font-bold text-right">Hafs Baseline</th>
                            <th className="px-3 py-2 font-bold text-right">Qaloon Primary</th>
                            {scholarlyMode === 'full' && (
                              <th className="px-3 py-2 font-bold text-right">[Secondary]</th>
                            )}
                            <th className="px-3 py-2 font-bold">Rule Summary</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                          {ch.examples.map((ex, ei) => (
                            <tr key={ei} style={{ backgroundColor: 'var(--bg-surface)' }}>
                              <td className="px-3 py-2.5 font-semibold whitespace-nowrap" style={{ color: 'var(--ink-muted)' }}>
                                {ex.ayahRef}
                              </td>
                              <td dir="rtl" className="px-3 py-2.5 text-right font-arabic-uthmani text-lg whitespace-nowrap" style={{ color: 'var(--ink-secondary)' }}>
                                {ex.hafsAr}
                              </td>
                              <td dir="rtl" className="px-3 py-2.5 text-right font-arabic-uthmani text-lg whitespace-nowrap" style={{ color: 'var(--accent-emerald)' }}>
                                {ex.qaloonPrimaryAr}
                              </td>
                              {scholarlyMode === 'full' && (
                                <td dir="rtl" className="px-3 py-2.5 text-right font-arabic-uthmani text-base whitespace-nowrap" style={{ color: 'var(--bracket-ink)' }}>
                                  {ex.qaloonSecondaryAr ? `[${ex.qaloonSecondaryAr}]` : '—'}
                                </td>
                              )}
                              <td className="px-3 py-2.5 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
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

                  {/* Optional Exception Pills */}
                  {ch.exceptions && ch.exceptions.length > 0 && (
                    <div className="space-y-2 pt-1">
                      {ch.exceptionListTitle && (
                        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                          {ch.exceptionListTitle}
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {ch.exceptions.map((ex, xi) => (
                          <div
                            key={xi}
                            className="rounded-xl border p-3 text-xs"
                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span dir="rtl" className="font-arabic-uthmani text-lg" style={{ color: 'var(--accent-emerald)' }}>
                                {ex.arabic}
                              </span>
                              <span className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                                {ex.ayahRef}
                              </span>
                            </div>
                            <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                              {ex.noteEn}
                              <SecondaryBracketPill textEn={ex.secondaryBracketEn} />
                              {scholarlyMode === 'full' &&
                                ex.footnoteIds?.map((fid) => (
                                  <FootnoteBadge key={fid} footnoteId={fid} indexNumber={fnMap[fid]} />
                                ))}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <FootnoteListSection footnoteIds={chFns} title={`Chapter ${ch.order} Footnotes & Citations`} />
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
