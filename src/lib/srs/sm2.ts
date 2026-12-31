import type { SrsCardState } from '@/types/qaloon';

export type SrsGrade = 0 | 3 | 4 | 5; // Again | Hard | Good | Easy
export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

const DAY_MS = 24 * 60 * 60 * 1000;
const TEN_MIN_MS = 10 * 60 * 1000;

export function createInitialSrsState(cardId: string, now = Date.now()): SrsCardState {
  return {
    cardId,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    dueAt: now,
    lastReviewedAt: 0,
  };
}

export function reviewSrsCard(
  prev: SrsCardState | undefined,
  cardId: string,
  grade: SrsGrade,
  now = Date.now()
): SrsCardState {
  const state = prev ?? createInitialSrsState(cardId, now);
  let { easeFactor, intervalDays, repetitions } = state;

  if (grade < 3) {
    repetitions = 0;
    intervalDays = 0;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
    return {
      cardId,
      easeFactor,
      intervalDays,
      repetitions,
      dueAt: now + TEN_MIN_MS,
      lastReviewedAt: now,
    };
  }

  if (repetitions === 0) {
    intervalDays = grade === 5 ? 3 : 1;
  } else if (repetitions === 1) {
    intervalDays = grade === 3 ? 3 : grade === 5 ? 8 : 6;
  } else {
    const modifier = grade === 3 ? 0.85 : grade === 5 ? 1.25 : 1;
    intervalDays = Math.max(1, Math.round(intervalDays * easeFactor * modifier));
  }
  repetitions += 1;
  const delta = 0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02);
  easeFactor = Math.max(1.3, Number((easeFactor + delta).toFixed(2)));

  return {
    cardId,
    easeFactor,
    intervalDays,
    repetitions,
    dueAt: now + intervalDays * DAY_MS,
    lastReviewedAt: now,
  };
}

export function reviewSm2Card(
  state: SrsCardState,
  rating: ReviewRating,
  now = Date.now()
): SrsCardState {
  const gradeMap: Record<ReviewRating, SrsGrade> = {
    again: 0,
    hard: 3,
    good: 4,
    easy: 5,
  };
  return reviewSrsCard(state, state.cardId, gradeMap[rating], now);
}

export function isCardDue(state: SrsCardState | undefined, now = Date.now()): boolean {
  if (!state) return true;
  return state.dueAt <= now;
}
