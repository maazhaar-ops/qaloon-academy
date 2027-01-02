'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { CourseLesson, CourseUnit, LessonStep } from '@/types/qaloon';
import { MATN_BY_ID } from '@/data/datasets';
import { useCourseStore } from '@/store/use-course-store';
import {
  FootnoteListSection,
  ScholarlyAnnotation,
  SecondaryBracketPill,
} from '@/components/scholarly/ScholarlyAnnotation';
import { GlossaryChips } from '@/components/aids/GlossaryPopover';
import { HafsCompareCard } from './HafsCompareCard';
import { VisualRuleWidgets } from './VisualRuleWidgets';
import { InteractiveBaytCard } from '@/components/matn/InteractiveBaytCard';
import { shuffleWithSeed } from '@/lib/quiz/shuffle';

interface LessonPlayerProps {
  lesson: CourseLesson;
  unit: CourseUnit;
  nextLesson?: CourseLesson;
}

function collectStepFootnotes(step: LessonStep): string[] {
  if (step.type === 'concept') {
    return step.keyPoints.flatMap((kp) => kp.footnoteIds ?? []);
  }
  if (step.type === 'hafs_compare') {
    return step.variants.flatMap((v) => v.footnoteIds ?? []);
  }
  if (step.type === 'reading_challenge' || step.type === 'tahrir_check') {
    return step.footnoteIds ?? [];
  }
  return [];
}

export function LessonPlayer({ lesson, unit, nextLesson }: LessonPlayerProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const completeLesson = useCourseStore((s) => s.completeLesson);
  const setActiveContext = useCourseStore((s) => s.setActiveContext);
  const setQuickRefOpen = useCourseStore((s) => s.setQuickRefOpen);
  const scholarlyMode = useCourseStore((s) => s.scholarlyMode);
  const toggleScholarlyMode = useCourseStore((s) => s.toggleScholarlyMode);

  useEffect(() => {
    setActiveContext({
      page: 'lesson',
      unitId: unit.id,
      lessonId: lesson.id,
      stepIndex: stepIdx,
    });
  }, [unit.id, lesson.id, stepIdx, setActiveContext]);

  const step = lesson.steps[stepIdx];
  const progressPct = Math.round(((stepIdx + 1) / lesson.steps.length) * 100);

  const isInteractiveStep = step.type === 'reading_challenge' || step.type === 'tahrir_check';
  const selectedOpt = isInteractiveStep ? answers[step.id] : undefined;
  const canProceed = !isInteractiveStep || Boolean(selectedOpt);

  function handleNext() {
    if (stepIdx < lesson.steps.length - 1) {
      setStepIdx((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const interactiveSteps = lesson.steps.filter(
      (s): s is Extract<LessonStep, { type: 'reading_challenge' | 'tahrir_check' }> =>
        s.type === 'reading_challenge' || s.type === 'tahrir_check'
    );
    const correctCount = interactiveSteps.filter((s) => answers[s.id] === s.correctOptionId).length;
    const scorePct =
      interactiveSteps.length > 0 ? Math.round((correctCount / interactiveSteps.length) * 100) : 100;
    completeLesson(lesson.id, scorePct, lesson.xpReward, lesson.unlocksSrsCardIds);
    setCompleted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (completed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="academy-card rounded-3xl p-8 text-center">
          <div
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
          >
            <Award className="h-9 w-9" />
          </div>
          <h1 className="mt-4 text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
            Lesson Complete!
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {lesson.title} · {unit.title}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <div
              className="rounded-xl px-4 py-2 text-sm font-bold"
              style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
            >
              +{lesson.xpReward} XP Earned
            </div>
            {lesson.unlocksSrsCardIds && lesson.unlocksSrsCardIds.length > 0 && (
              <div
                className="rounded-xl px-4 py-2 text-sm font-bold"
                style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
              >
                {lesson.unlocksSrsCardIds.length} SRS Flashcards Unlocked
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-xl border px-4 py-2.5 text-sm font-bold"
              style={{
                backgroundColor: 'var(--bg-well)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              Back to Course Path
            </Link>
            {nextLesson && nextLesson.unitId === unit.id ? (
              <Link
                href={`/lesson/${nextLesson.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--accent-emerald)' }}
              >
                Next Lesson: {nextLesson.title}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <Link
                href={`/quiz/${unit.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--accent-emerald)' }}
              >
                Take {unit.title} Mastery Quiz
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const stepFootnotes = collectStepFootnotes(step);
  const fnIndexMap = Object.fromEntries(Array.from(new Set(stepFootnotes)).map((id, i) => [id, i + 1]));

  return (
    <main className="mx-auto max-w-3xl px-4 py-5 pb-28">
      {/* Top Immersive Bar */}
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
          Exit Lesson
        </Link>

        <div className="flex-1 max-w-xs">
          <div className="flex items-center justify-between text-[11px] font-semibold mb-1" style={{ color: 'var(--ink-muted)' }}>
            <span>Step {stepIdx + 1} of {lesson.steps.length}</span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-well)' }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent-emerald)' }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleScholarlyMode}
            className="rounded-lg border px-2 py-1.5 text-[11px] font-bold cursor-pointer"
            style={{
              backgroundColor: scholarlyMode === 'full' ? 'var(--bracket-bg)' : 'var(--bg-surface)',
              borderColor: scholarlyMode === 'full' ? 'var(--bracket-border)' : 'var(--border-subtle)',
              color: scholarlyMode === 'full' ? 'var(--bracket-ink)' : 'var(--ink-secondary)',
            }}
            title="Toggle [brackets] and footnotes"
          >
            {scholarlyMode === 'full' ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setQuickRefOpen(true)}
            className="rounded-lg border p-1.5 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-emerald)',
            }}
            aria-label="Open Quick Reference"
          >
            <Compass className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Lesson Header */}
      <div className="mt-5 mb-4">
        <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent-emerald)' }}>
          Unit {unit.order} · {unit.title}
        </div>
        <h1 className="mt-0.5 text-xl sm:text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
          {lesson.title}
        </h1>
      </div>

      {/* Step Renderer */}
      {step.type === 'concept' && (
        <div className="academy-card rounded-2xl p-5 sm:p-6">
          <span
            className="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
            style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
          >
            {step.eyebrow}
          </span>
          <h2 className="mt-2 text-lg sm:text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
            {step.title}
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {step.summary}
          </p>

          {step.analogy && (
            <div
              className="mt-4 rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed"
              style={{
                backgroundColor: 'var(--accent-amber-soft)',
                borderColor: 'var(--accent-amber-border)',
                color: 'var(--ink-primary)',
              }}
            >
              <strong style={{ color: 'var(--accent-amber)' }}>Mental Model: </strong>
              {step.analogy}
            </div>
          )}

          <ul className="mt-4 space-y-3">
            {step.keyPoints.map((kp, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent-emerald)' }}
                />
                <div className="min-w-0 flex-1">
                  <ScholarlyAnnotation rule={kp} footnoteIndexMap={fnIndexMap} />
                </div>
              </li>
            ))}
          </ul>

          <FootnoteListSection footnoteIds={stepFootnotes} />
          <GlossaryChips ids={step.glossaryIds} />
        </div>
      )}

      {step.type === 'hafs_compare' && (
        <>
          <HafsCompareCard step={step} />
          <FootnoteListSection footnoteIds={stepFootnotes} />
        </>
      )}

      {step.type === 'visual_rule' && <VisualRuleWidgets step={step} />}

      {step.type === 'bayt_spotlight' && (
        <div className="space-y-4">
          <div className="academy-card rounded-2xl p-5">
            <span
              className="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
              style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
            >
              Matn al-Shatibiyyah Spotlight
            </span>
            <h2 className="mt-2 text-lg sm:text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
              {step.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {step.plainEnglishGuide}
            </p>
            {step.focusTip && (
              <div
                className="mt-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--accent-emerald-soft)',
                  borderColor: 'var(--accent-emerald-border)',
                  color: 'var(--ink-primary)',
                }}
              >
                <strong style={{ color: 'var(--accent-emerald)' }}>Study Tip: </strong>
                {step.focusTip}
              </div>
            )}
            <GlossaryChips ids={step.glossaryIds} />
          </div>

          {step.baytIds.map((bid) => {
            const bayt = MATN_BY_ID[bid];
            return bayt ? <InteractiveBaytCard key={bid} bayt={bayt} /> : null;
          })}
        </div>
      )}

      {(step.type === 'reading_challenge' || step.type === 'tahrir_check') && (
        <div className="academy-card rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
              style={{
                backgroundColor:
                  step.type === 'tahrir_check'
                    ? 'var(--accent-rose-soft)'
                    : 'var(--accent-emerald-soft)',
                color:
                  step.type === 'tahrir_check'
                    ? 'var(--accent-rose)'
                    : 'var(--accent-emerald)',
              }}
            >
              {step.type === 'tahrir_check' ? 'Tahrir Check' : 'Recitation Check'}
            </span>
            <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              {step.ayahRef}
            </span>
          </div>

          <h2 className="mt-2 text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
            {step.prompt}
          </h2>

          <div
            className="mt-3 rounded-xl border p-4 text-center"
            style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
          >
            <p dir="rtl" className="font-arabic-uthmani text-2xl sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {step.type === 'reading_challenge' ? step.wordAr : step.ayahAr}
            </p>
            {step.type === 'reading_challenge' && (
              <p className="mt-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                {step.hafsNote}
              </p>
            )}
          </div>

          <div className="mt-4 space-y-2.5">
            {shuffleWithSeed<
              { id: string; label: string; arabic?: string; sublabel?: string }
            >(step.options, `${lesson.id}:${step.id}`).map((opt) => {
              const isChosen = selectedOpt === opt.id;
              const isCorrect = opt.id === step.correctOptionId;
              const showResult = Boolean(selectedOpt);

              let bg = 'var(--bg-surface)';
              let border = 'var(--border-subtle)';
              if (showResult && isCorrect) {
                bg = 'var(--accent-emerald-soft)';
                border = 'var(--accent-emerald)';
              } else if (showResult && isChosen && !isCorrect) {
                bg = 'var(--accent-rose-soft)';
                border = 'var(--accent-rose)';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={showResult}
                  onClick={() => setAnswers((prev) => ({ ...prev, [step.id]: opt.id }))}
                  className="w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer disabled:cursor-default"
                  style={{ backgroundColor: bg, borderColor: border }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                        {opt.label}
                      </div>
                      {opt.arabic && (
                        <div dir="rtl" className="mt-1 font-arabic-uthmani text-xl" style={{ color: 'var(--accent-emerald)' }}>
                          {opt.arabic}
                        </div>
                      )}
                      {opt.sublabel && (
                        <div className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                          {opt.sublabel}
                        </div>
                      )}
                    </div>
                    {showResult && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-emerald)' }} />
                    )}
                    {showResult && isChosen && !isCorrect && (
                      <XCircle className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-rose)' }} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedOpt && (
            <div
              className="mt-4 rounded-xl border p-4 text-xs sm:text-sm leading-relaxed"
              style={{
                backgroundColor:
                  selectedOpt === step.correctOptionId
                    ? 'var(--accent-emerald-soft)'
                    : 'var(--accent-amber-soft)',
                borderColor:
                  selectedOpt === step.correctOptionId
                    ? 'var(--accent-emerald-border)'
                    : 'var(--accent-amber-border)',
                color: 'var(--ink-primary)',
              }}
            >
              <strong>
                {selectedOpt === step.correctOptionId ? 'Excellent! ' : 'Key Rule: '}
              </strong>
              {step.explanation}
              {step.type === 'reading_challenge' && (
                <SecondaryBracketPill textEn={step.secondaryBracketEn} />
              )}
            </div>
          )}

          <FootnoteListSection footnoteIds={stepFootnotes} />
        </div>
      )}

      {/* Sticky Footer Controls */}
      <div
        className="fixed bottom-0 inset-x-0 border-t px-4 py-3 z-20"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => {
              setStepIdx((i) => Math.max(0, i - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-well)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          <button
            type="button"
            disabled={!canProceed}
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs sm:text-sm font-bold text-white disabled:opacity-40 cursor-pointer"
            style={{ backgroundColor: 'var(--accent-emerald)' }}
          >
            {stepIdx === lesson.steps.length - 1 ? 'Complete Lesson' : 'Continue'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
