'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Layers,
  RotateCcw,
  ShieldCheck,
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
import { shuffleWithSeed } from '@/lib/quiz/shuffle';

export default function PracticePage() {
  const [tab, setTab] = useState<'srs' | 'reading' | 'tahrir'>('srs');
  const [deckFilter, setDeckFilter] = useState<string>('all');
  const [flipped, setFlipped] = useState(false);

  const [rcIdx, setRcIdx] = useState(0);
  const [rcChoice, setRcChoice] = useState<string | null>(null);
  const [rcScore, setRcScore] = useState(0);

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
  const rcCycle = Math.floor(rcIdx / PRACTICE_READING_CHALLENGES.length);
  const rcOptions = useMemo(
    () => shuffleWithSeed(rc.options, `qaloon-drill:${rc.id}:${rcCycle}`),
    [rc, rcCycle]
  );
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
      <header className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
            Active Recall &amp; Mastery Drills
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink-primary)]">
            Practice Hub
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Review spaced-repetition flashcards, test Hafs → Qaloon recitation, and drill Shatibiyyah Tahrirat.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-1 gap-0.5">
          {[
            { id: 'srs', label: `Flashcards (${dueTotal} due)`, icon: Layers },
            { id: 'reading', label: `Recitation Drills (${PRACTICE_READING_CHALLENGES.length})`, icon: BookOpenCheck },
            { id: 'tahrir', label: `Tahrirat Drill (${TAHRIR_DRILL_QUESTIONS.length})`, icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as 'srs' | 'reading' | 'tahrir')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-emerald)] shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* TAB 1: SM-2 FLASHCARDS */}
      {tab === 'srs' && (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="srs-deck-select" className="text-xs font-bold text-[var(--ink-muted)]">
              Deck:
            </label>
            <select
              id="srs-deck-select"
              value={deckFilter}
              onChange={(e) => {
                setDeckFilter(e.target.value);
                setFlipped(false);
              }}
              className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] outline-none"
            >
              <option value="all">All Decks ({SRS_SEED_CARDS.length} cards)</option>
              <option value="biographies">Biographies &amp; Isnad</option>
              <option value="usul">Usul Rules</option>
              <option value="tahrirat">Tahrirat</option>
              <option value="yaat">Ya&apos;at (Idafah &amp; Zawa&apos;id)</option>
              <option value="tafarrudat">Tafarrudat</option>
              <option value="matn">Matn &amp; Farsh</option>
            </select>
          </div>

          {currentCard && (
            <div className="academy-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span className="font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
                  {currentCard.deck}
                </span>
                {currentCard.baytRef && <span className="font-semibold">{currentCard.baytRef}</span>}
              </div>

              <h2 className="text-lg font-extrabold text-[var(--ink-primary)]">
                {currentCard.frontTitle}
              </h2>

              {currentCard.frontArabic && (
                <div
                  dir="rtl"
                  className="rounded-xl bg-[var(--bg-well)] p-4 text-center font-arabic-uthmani text-2xl sm:text-3xl text-[var(--ink-primary)]"
                >
                  {currentCard.frontArabic}
                </div>
              )}

              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {currentCard.frontPrompt}
              </p>

              {!flipped ? (
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="w-full rounded-xl bg-[var(--accent-emerald)] py-3 text-sm font-bold text-white transition hover:bg-[var(--accent-emerald-hover)] cursor-pointer"
                >
                  Reveal Answer
                </button>
              ) : (
                <div className="space-y-4 border-t border-[var(--border-subtle)] pt-4">
                  <div className="rounded-xl bg-[var(--accent-emerald-soft)] p-4 space-y-1.5">
                    <div className="text-sm font-bold text-[var(--ink-primary)]">
                      {currentCard.backAnswer}
                      <SecondaryBracketPill textEn={currentCard.secondaryBracketEn} />
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {currentCard.backDetails}
                    </p>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { rating: 'again' as const, label: 'Again', sub: '10m', color: 'var(--accent-rose)', bg: 'var(--accent-rose-soft)' },
                      { rating: 'hard' as const, label: 'Hard', sub: '1d', color: 'var(--accent-amber)', bg: 'var(--accent-amber-soft)' },
                      { rating: 'good' as const, label: 'Good', sub: 'Next', color: 'var(--accent-emerald)', bg: 'var(--accent-emerald-soft)' },
                      { rating: 'easy' as const, label: 'Easy', sub: 'Fast', color: 'var(--accent-emerald)', bg: 'var(--bg-well)' },
                    ].map((btn) => (
                      <button
                        key={btn.rating}
                        type="button"
                        onClick={() => rateCard(btn.rating)}
                        className="rounded-xl py-2.5 text-center transition hover:brightness-95 cursor-pointer"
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

      {/* TAB 2: RECITATION CHALLENGES */}
      {tab === 'reading' && (
        <div className="academy-card mx-auto max-w-2xl rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
              {rc.category} · {(rcIdx % PRACTICE_READING_CHALLENGES.length) + 1}/{PRACTICE_READING_CHALLENGES.length}
            </span>
            <span className="font-bold text-[var(--ink-muted)]">Score: {rcScore}</span>
          </div>

          <h2 className="text-lg font-extrabold text-[var(--ink-primary)]">{rc.prompt}</h2>

          <div className="rounded-xl bg-[var(--bg-well)] p-4 text-center">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              {rc.ayahRef}
            </div>
            <div dir="rtl" className="mt-1 font-arabic-uthmani text-2xl sm:text-3xl text-[var(--ink-primary)]">
              {rc.wordAr}
            </div>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">{rc.hafsBaseline}</p>
          </div>

          <div className="space-y-2">
            {rcOptions.map((opt) => {
              const isChosen = rcChoice === opt.id;
              const isCorrect = opt.id === rc.correctOptionId;
              let cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-well)]/60';
              if (rcChoice && isCorrect) {
                cls = 'border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)]';
              } else if (rcChoice && isChosen && !isCorrect) {
                cls = 'border-[var(--accent-rose)] bg-[var(--accent-rose-soft)]';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(rcChoice)}
                  onClick={() => pickReading(opt.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold text-[var(--ink-primary)]">
                        {opt.label}
                      </div>
                      {opt.arabic && (
                        <div dir="rtl" className="mt-1 font-arabic-uthmani text-xl text-[var(--accent-emerald)]">
                          {opt.arabic}
                        </div>
                      )}
                    </div>
                    {rcChoice && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--accent-emerald)]" />
                    )}
                    {rcChoice && isChosen && !isCorrect && (
                      <XCircle className="h-5 w-5 shrink-0 text-[var(--accent-rose)]" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {rcChoice && (
            <div className="space-y-3 pt-1">
              <div className="rounded-xl bg-[var(--bg-well)] p-3.5 text-xs sm:text-sm leading-relaxed text-[var(--ink-primary)]">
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
                  className="rounded-xl bg-[var(--accent-emerald)] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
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
        <div className="academy-card mx-auto max-w-2xl rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
              Tahrirat Drill · {(tdIdx % TAHRIR_DRILL_QUESTIONS.length) + 1}/{TAHRIR_DRILL_QUESTIONS.length}
            </span>
            <span className="font-bold text-[var(--ink-muted)]">Correct: {tdScore}</span>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-[var(--ink-secondary)]">
              {td.scenarioTitle} · {td.ayahRef}
            </div>
            <div
              dir="rtl"
              className="rounded-xl bg-[var(--bg-well)] p-3.5 text-right font-arabic-uthmani text-xl sm:text-2xl text-[var(--ink-primary)]"
            >
              {td.ayahAr}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 text-sm font-bold text-center text-[var(--ink-primary)]">
            {td.combinationSummary}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={tdAnswer !== null}
              onClick={() => pickTahrir(true)}
              className={`rounded-xl border py-3 text-xs sm:text-sm font-extrabold transition cursor-pointer disabled:opacity-80 ${
                tdAnswer !== null && td.isValid
                  ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald)] text-white'
                  : 'border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]'
              }`}
            >
              Valid in al-Shatibiyyah
            </button>
            <button
              type="button"
              disabled={tdAnswer !== null}
              onClick={() => pickTahrir(false)}
              className={`rounded-xl border py-3 text-xs sm:text-sm font-extrabold transition cursor-pointer disabled:opacity-80 ${
                tdAnswer !== null && !td.isValid
                  ? 'border-[var(--accent-rose)] bg-[var(--accent-rose)] text-white'
                  : 'border-[var(--accent-rose-border)] bg-[var(--accent-rose-soft)] text-[var(--accent-rose)]'
              }`}
            >
              Forbidden (Tarkib)
            </button>
          </div>

          {tdAnswer !== null && (
            <div className="space-y-3">
              <div className="rounded-xl bg-[var(--bg-well)] p-4 text-xs sm:text-sm leading-relaxed text-[var(--ink-primary)]">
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
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Drill
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTdIdx((i) => (i + 1) % TAHRIR_DRILL_QUESTIONS.length);
                    setTdAnswer(null);
                  }}
                  className="rounded-xl bg-[var(--accent-emerald)] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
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
