'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { CourseUnit } from '@/types/qaloon';
import { useCourseStore } from '@/store/use-course-store';
import { FootnoteListSection } from '@/components/scholarly/ScholarlyAnnotation';
import { shuffleWithSeed } from '@/lib/quiz/shuffle';

export function UnitQuizPlayer({ unit }: { unit: CourseUnit }) {
  const [idx, setIdx] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const recordUnitQuizScore = useCourseStore((s) => s.recordUnitQuizScore);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);

  useEffect(() => {
    setActiveContext({ page: 'quiz', unitId: unit.id, stepIndex: idx });
  }, [unit.id, idx, setActiveContext]);

  const q = unit.masteryQuiz[idx];
  const total = unit.masteryQuiz.length;

  const shuffledOptions = useMemo(
    () => (q ? shuffleWithSeed(q.options, `${unit.id}:${q.id}:${attempt}`) : []),
    [unit.id, q, attempt]
  );

  function choose(optId: string) {
    if (selected) return;
    setSelected(optId);
    if (optId === q.correctOptionId) {
      setCorrectCount((c) => c + 1);
    }
  }

  function next() {
    if (idx < total - 1) {
      setIdx((i) => i + 1);
      setSelected(null);
      return;
    }
    const finalScore = Math.round((correctCount / total) * 100);
    recordUnitQuizScore(unit.id, finalScore, 60);
    setFinished(true);
  }

  function restart() {
    setIdx(0);
    setAttempt((a) => a + 1);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
  }

  if (finished) {
    const scorePct = Math.round((correctCount / total) * 100);
    const passed = scorePct >= 80;
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="academy-card rounded-3xl p-8 text-center">
          <div
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: passed ? 'var(--accent-emerald-soft)' : 'var(--accent-amber-soft)',
              color: passed ? 'var(--accent-emerald)' : 'var(--accent-amber)',
            }}
          >
            <Award className="h-9 w-9" />
          </div>
          <h1 className="mt-4 text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
            {passed ? 'Unit Mastered!' : 'Good Review Run'}
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Unit {unit.order}: {unit.title}
          </p>
          <div className="mt-4 text-3xl font-extrabold" style={{ color: passed ? 'var(--accent-emerald)' : 'var(--accent-amber)' }}>
            {scorePct}% ({correctCount}/{total})
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
            {passed ? 'You scored 80%+ and unlocked Unit Mastery.' : 'Score 80% or higher to earn Unit Mastery.'}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-well)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-bold text-white"
              style={{ backgroundColor: 'var(--accent-emerald)' }}
            >
              Return to Course Path
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Exit Quiz
        </Link>
        <span className="text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
          Question {idx + 1} / {total}
        </span>
      </div>

      <div className="mt-5 academy-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
            style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
          >
            Unit {unit.order} Mastery Quiz · {q.kind}
          </span>
          {q.ayahRef && (
            <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              {q.ayahRef}
            </span>
          )}
        </div>

        <h1 className="mt-3 text-lg sm:text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
          {q.prompt}
        </h1>

        {q.arabicContext && (
          <div
            dir="rtl"
            className="mt-3 rounded-xl border p-4 text-center font-arabic-uthmani text-2xl sm:text-3xl"
            style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
          >
            {q.arabicContext}
          </div>
        )}

        <div className="mt-4 space-y-2.5">
          {shuffledOptions.map((opt) => {
            const isChosen = selected === opt.id;
            const isCorrect = opt.id === q.correctOptionId;
            let bg = 'var(--bg-surface)';
            let border = 'var(--border-subtle)';
            if (selected && isCorrect) {
              bg = 'var(--accent-emerald-soft)';
              border = 'var(--accent-emerald)';
            } else if (selected && isChosen && !isCorrect) {
              bg = 'var(--accent-rose-soft)';
              border = 'var(--accent-rose)';
            }
            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(selected)}
                onClick={() => choose(opt.id)}
                className="w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer disabled:cursor-default"
                style={{ backgroundColor: bg, borderColor: border }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {opt.label}
                    </div>
                    {opt.sublabel && (
                      <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                        {opt.sublabel}
                      </div>
                    )}
                  </div>
                  {selected && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-emerald)' }} />
                  )}
                  {selected && isChosen && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-rose)' }} />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {selected && (
          <>
            <div
              className="mt-4 rounded-xl border p-4 text-xs sm:text-sm leading-relaxed"
              style={{
                backgroundColor:
                  selected === q.correctOptionId
                    ? 'var(--accent-emerald-soft)'
                    : 'var(--accent-amber-soft)',
                borderColor:
                  selected === q.correctOptionId
                    ? 'var(--accent-emerald-border)'
                    : 'var(--accent-amber-border)',
                color: 'var(--ink-primary)',
              }}
            >
              <strong>{selected === q.correctOptionId ? 'Correct! ' : 'Explanation: '}</strong>
              {q.explanation}
            </div>

            {q.footnoteIds && q.footnoteIds.length > 0 && (
              <FootnoteListSection footnoteIds={q.footnoteIds} />
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
                style={{ backgroundColor: 'var(--accent-emerald)' }}
              >
                {idx === total - 1 ? 'Finish Quiz' : 'Next Question'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
