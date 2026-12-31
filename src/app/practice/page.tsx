'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Layers,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { SRS_SEED_CARDS } from '@/data/srs-seed';
import { PRACTICE_READING_CHALLENGES, TAHRIR_DRILL_QUESTIONS } from '@/data/drills';
import { isCardDue, type ReviewRating } from '@/lib/srs/sm2';
import { useCourseStore } from '@/store/use-course-store';
import {
  FootnoteBadge,
  SecondaryBracketPill,
} from '@/components/scholarly/ScholarlyAnnotation';

export default function PracticePage() {
  const [tab, setTab] = useState<'srs' | 'reading' | 'tahrir'>('srs');
  const [deckFilter, setDeckFilter] = useState<string>('all');
  const [flipped, setFlipped] = useState(false);

  // Reading challenge state
  const [rcIdx, setRcIdx] = useState(0);
  const [rcChoice, setRcChoice] = useState<string | null>(null);
  const [rcScore, setRcScore] = useState(0);

  // Tahrir legality drill state
  const [tdIdx, setTdIdx] = useState(0);
  const [tdAnswer, setTdAnswer] = useState<boolean | null>(null);
  const [tdScore, setTdScore] = useState(0);

  const srsState = useCourseStore((s) => s.srsState);
  const reviewSrsCard = useCourseStore((s) => s.reviewSrsCard);
  const awardPracticeXp = useCourseStore((s) => s.awardPracticeXp);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  useEffect(() => {
    setActiveContext({ page: 'practice' });
  }, [setActiveContext]);

  const [nowMs, setNowMs] = useState<number>(() => Number(new Date()));

  const deckCards = useMemo(() => {
    const base =
      deckFilter === 'all'
        ? SRS_SEED_CARDS
        : SRS_SEED_CARDS.filter((c) => c.deck === deckFilter);
    const due = base.filter((c) => {
      const st = srsState[c.id];
      return !st || isCardDue(st, nowMs);
    });
    return due.length > 0 ? due : base;
  }, [deckFilter, srsState, nowMs]);

  const currentCard = deckCards[0];
  const dueTotal = useMemo(() => {
    return SRS_SEED_CARDS.filter((c) => {
      const st = srsState[c.id];
      return !st || isCardDue(st, nowMs);
    }).length;
  }, [srsState, nowMs]);

  function rateCard(rating: ReviewRating) {
    if (!currentCard) return;
    reviewSrsCard(currentCard.id, rating);
    setNowMs(Number(new Date()));
    setFlipped(false);
  }

  const rc = PRACTICE_READING_CHALLENGES[rcIdx % PRACTICE_READING_CHALLENGES.length];
  function pickReading(optId: string) {
    if (rcChoice) return;
    setRcChoice(optId);
    if (optId === rc.correctOptionId) {
      setRcScore((s) => s + 1);
      awardPracticeXp(10);
    }
  }

  const td = TAHRIR_DRILL_QUESTIONS[tdIdx % TAHRIR_DRILL_QUESTIONS.length];
  function pickTahrir(choiceValid: boolean) {
    if (tdAnswer !== null) return;
    setTdAnswer(choiceValid);
    if (choiceValid === td.isValid) {
      setTdScore((s) => s + 1);
      awardPracticeXp(12);
    }
  }

  return (
    <div className="space-y-6">
      <section className="academy-card rounded-2xl p-5 sm:p-6">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
          style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
        >
          <Sparkles className="h-3.5 w-3.5" /> Active Recall &amp; Mastery Drills
        </span>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
          Qaloon Practice Hub
        </h1>
        <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Reinforce Biographies, Usul, Ya&apos;at, Tafarrudat, and Tahrirat using SM-2 flashcards, Hafs→Qaloon recitation drills, and rapid Valid/Forbidden Tahrirat checks.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: 'srs', label: `SM-2 Flashcards (${dueTotal} due)`, icon: Layers },
            { id: 'reading', label: `How Would Qaloon Read It? (${PRACTICE_READING_CHALLENGES.length})`, icon: BookOpenCheck },
            { id: 'tahrir', label: `Tahrirat Legality Drill (${TAHRIR_DRILL_QUESTIONS.length})`, icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as 'srs' | 'reading' | 'tahrir')}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-emerald)' : 'var(--bg-well)',
                  color: active ? '#ffffff' : 'var(--ink-secondary)',
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: SM-2 FLASHCARDS */}
      {tab === 'srs' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: `All Decks (${SRS_SEED_CARDS.length})` },
              { id: 'biographies', label: 'Biographies & Isnad' },
              { id: 'usul', label: 'Usul Rules' },
              { id: 'tahrirat', label: 'Tahrirat' },
              { id: 'yaat', label: 'Ya\'at' },
              { id: 'tafarrudat', label: 'Tafarrudat' },
              { id: 'matn', label: 'Matn & Farsh' },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setDeckFilter(d.id);
                  setFlipped(false);
                }}
                className="rounded-full px-3 py-1 text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: deckFilter === d.id ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
                  color: deckFilter === d.id ? 'var(--accent-emerald)' : 'var(--ink-secondary)',
                  border: `1px solid ${deckFilter === d.id ? 'var(--accent-emerald-border)' : 'var(--border-subtle)'}`,
                }}
              >
                {d.label}
              </button>
            ))}
          </div>

          {currentCard && (
            <div className="academy-card mx-auto max-w-2xl rounded-3xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span
                  className="rounded-full px-2.5 py-0.5 font-bold uppercase tracking-wide"
                  style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
                >
                  {currentCard.deck}
                </span>
                {currentCard.baytRef && (
                  <span className="font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {currentCard.baytRef}
                  </span>
                )}
              </div>

              <h2 className="text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
                {currentCard.frontTitle}
              </h2>

              {currentCard.frontArabic && (
                <div
                  dir="rtl"
                  className="rounded-2xl border p-4 text-center font-arabic-uthmani text-2xl sm:text-3xl"
                  style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
                >
                  {currentCard.frontArabic}
                </div>
              )}

              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {currentCard.frontPrompt}
              </p>

              {!flipped ? (
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="w-full rounded-xl py-3 text-sm font-bold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-emerald)' }}
                >
                  Reveal Answer
                </button>
              ) : (
                <div className="space-y-4 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div
                    className="rounded-xl border p-4 space-y-1.5"
                    style={{ backgroundColor: 'var(--accent-emerald-soft)', borderColor: 'var(--accent-emerald-border)' }}
                  >
                    <div className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {currentCard.backAnswer}
                      <SecondaryBracketPill textEn={currentCard.secondaryBracketEn} />
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {currentCard.backDetails}
                    </p>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { rating: 'again' as const, label: 'Again', sub: '10m', color: 'var(--accent-rose)', bg: 'var(--accent-rose-soft)' },
                      { rating: 'hard' as const, label: 'Hard', sub: '1d', color: 'var(--accent-amber)', bg: 'var(--accent-amber-soft)' },
                      { rating: 'good' as const, label: 'Good', sub: 'Next', color: 'var(--accent-emerald)', bg: 'var(--accent-emerald-soft)' },
                      { rating: 'easy' as const, label: 'Easy', sub: 'Fast', color: 'var(--accent-sky)', bg: 'var(--accent-sky-soft)' },
                    ].map((btn) => (
                      <button
                        key={btn.rating}
                        type="button"
                        onClick={() => rateCard(btn.rating)}
                        className="rounded-xl py-2.5 text-center transition-transform hover:scale-[1.02] cursor-pointer"
                        style={{ backgroundColor: btn.bg, color: btn.color }}
                      >
                        <div className="text-xs font-extrabold">{btn.label}</div>
                        <div className="text-[10px] opacity-80">{btn.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: HOW WOULD QALOON READ IT? */}
      {tab === 'reading' && (
        <div className="academy-card mx-auto max-w-2xl rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span
              className="rounded-full px-2.5 py-0.5 font-bold"
              style={{ backgroundColor: 'var(--accent-sky-soft)', color: 'var(--accent-sky)' }}
            >
              {rc.category} · Challenge {(rcIdx % PRACTICE_READING_CHALLENGES.length) + 1}/{PRACTICE_READING_CHALLENGES.length}
            </span>
            <span className="font-bold" style={{ color: 'var(--accent-emerald)' }}>
              Session Score: {rcScore}
            </span>
          </div>

          <h2 className="text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
            {rc.prompt}
          </h2>

          <div
            className="rounded-2xl border p-4 text-center"
            style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              {rc.ayahRef}
            </div>
            <div dir="rtl" className="mt-1 font-arabic-uthmani text-2xl sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {rc.wordAr}
            </div>
            <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
              {rc.hafsBaseline}
            </p>
          </div>

          <div className="space-y-2.5">
            {rc.options.map((opt) => {
              const isChosen = rcChoice === opt.id;
              const isCorrect = opt.id === rc.correctOptionId;
              let bg = 'var(--bg-surface)';
              let border = 'var(--border-subtle)';
              if (rcChoice && isCorrect) {
                bg = 'var(--accent-emerald-soft)';
                border = 'var(--accent-emerald)';
              } else if (rcChoice && isChosen && !isCorrect) {
                bg = 'var(--accent-rose-soft)';
                border = 'var(--accent-rose)';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(rcChoice)}
                  onClick={() => pickReading(opt.id)}
                  className="w-full rounded-xl border p-3.5 text-left cursor-pointer disabled:cursor-default"
                  style={{ backgroundColor: bg, borderColor: border }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                        {opt.label}
                      </div>
                      {opt.arabic && (
                        <div dir="rtl" className="mt-1 font-arabic-uthmani text-xl" style={{ color: 'var(--accent-emerald)' }}>
                          {opt.arabic}
                        </div>
                      )}
                    </div>
                    {rcChoice && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-emerald)' }} />
                    )}
                    {rcChoice && isChosen && !isCorrect && (
                      <XCircle className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-rose)' }} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {rcChoice && (
            <div className="space-y-3">
              <div
                className="rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed"
                style={{
                  backgroundColor:
                    rcChoice === rc.correctOptionId
                      ? 'var(--accent-emerald-soft)'
                      : 'var(--accent-amber-soft)',
                  borderColor:
                    rcChoice === rc.correctOptionId
                      ? 'var(--accent-emerald-border)'
                      : 'var(--accent-amber-border)',
                  color: 'var(--ink-primary)',
                }}
              >
                {rc.explanation}
                <SecondaryBracketPill textEn={rc.secondaryBracketEn} />
                {rc.footnoteIds?.map((fid, i) => (
                  <FootnoteBadge key={fid} footnoteId={fid} indexNumber={i + 1} />
                ))}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setRcIdx((i) => (i + 1) % PRACTICE_READING_CHALLENGES.length);
                    setRcChoice(null);
                  }}
                  className="rounded-xl px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-emerald)' }}
                >
                  Next Challenge
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: TAHRIRAT LEGALITY DRILL */}
      {tab === 'tahrir' && (
        <div className="academy-card mx-auto max-w-2xl rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span
              className="rounded-full px-2.5 py-0.5 font-bold"
              style={{ backgroundColor: 'var(--accent-rose-soft)', color: 'var(--accent-rose)' }}
            >
              Tahrirat Drill {(tdIdx % TAHRIR_DRILL_QUESTIONS.length) + 1}/{TAHRIR_DRILL_QUESTIONS.length}
            </span>
            <span className="font-bold" style={{ color: 'var(--accent-emerald)' }}>
              Correct: {tdScore}
            </span>
          </div>

          <div>
            <div className="text-xs font-bold" style={{ color: 'var(--accent-emerald)' }}>
              {td.scenarioTitle} · {td.ayahRef}
            </div>
            <div
              dir="rtl"
              className="mt-2 rounded-xl border p-3.5 text-right font-arabic-uthmani text-xl sm:text-2xl"
              style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
            >
              {td.ayahAr}
            </div>
          </div>

          <div
            className="rounded-xl border p-4 text-sm font-bold text-center"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
          >
            {td.combinationSummary}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={tdAnswer !== null}
              onClick={() => pickTahrir(true)}
              className="rounded-xl border py-3.5 text-sm font-extrabold transition-all cursor-pointer disabled:opacity-70"
              style={{
                backgroundColor:
                  tdAnswer !== null && td.isValid
                    ? 'var(--accent-emerald)'
                    : 'var(--accent-emerald-soft)',
                borderColor: 'var(--accent-emerald-border)',
                color: tdAnswer !== null && td.isValid ? '#ffffff' : 'var(--accent-emerald)',
              }}
            >
              Valid in al-Shatibiyyah
            </button>
            <button
              type="button"
              disabled={tdAnswer !== null}
              onClick={() => pickTahrir(false)}
              className="rounded-xl border py-3.5 text-sm font-extrabold transition-all cursor-pointer disabled:opacity-70"
              style={{
                backgroundColor:
                  tdAnswer !== null && !td.isValid
                    ? 'var(--accent-rose)'
                    : 'var(--accent-rose-soft)',
                borderColor: 'var(--accent-rose-border)',
                color: tdAnswer !== null && !td.isValid ? '#ffffff' : 'var(--accent-rose)',
              }}
            >
              Forbidden (Tarkib)
            </button>
          </div>

          {tdAnswer !== null && (
            <div className="space-y-3">
              <div
                className="rounded-xl border p-4 text-xs sm:text-sm leading-relaxed"
                style={{
                  backgroundColor:
                    tdAnswer === td.isValid
                      ? 'var(--accent-emerald-soft)'
                      : 'var(--accent-rose-soft)',
                  borderColor:
                    tdAnswer === td.isValid
                      ? 'var(--accent-emerald-border)'
                      : 'var(--accent-rose-border)',
                  color: 'var(--ink-primary)',
                }}
              >
                <strong>{tdAnswer === td.isValid ? 'Spot on! ' : 'Watch out: '}</strong>
                {td.explanation}
                {td.footnoteId && <FootnoteBadge footnoteId={td.footnoteId} indexNumber={1} />}
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setTdIdx(0);
                    setTdScore(0);
                    setTdAnswer(null);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Drill
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTdIdx((i) => (i + 1) % TAHRIR_DRILL_QUESTIONS.length);
                    setTdAnswer(null);
                  }}
                  className="rounded-xl px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-emerald)' }}
                >
                  Next Combination
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
