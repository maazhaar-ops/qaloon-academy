'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  LearnerProgressSnapshot,
  ScholarlyMode,
  SrsCardState,
  VerseNumberingMode,
} from '@/types/qaloon';
import { createInitialSrsState, reviewSm2Card, type ReviewRating } from '@/lib/srs/sm2';

export interface ActiveCourseContext {
  page: string;
  unitId?: string;
  lessonId?: string;
  stepIndex?: number;
  baytNumber?: number;
  surahNumber?: number;
}

export interface CourseStoreState extends LearnerProgressSnapshot {
  theme: 'light' | 'dark';
  scholarlyMode: ScholarlyMode;
  verseNumbering: VerseNumberingMode;
  showArabicSharh: boolean;
  showTransliteration: boolean;
  arabicFontScale: 'md' | 'lg' | 'xl';
  quickRefOpen: boolean;
  activeContext: ActiveCourseContext;

  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  setScholarlyMode: (mode: ScholarlyMode) => void;
  toggleScholarlyMode: () => void;
  setVerseNumbering: (mode: VerseNumberingMode) => void;
  setShowArabicSharh: (val: boolean) => void;
  setShowTransliteration: (val: boolean) => void;
  setArabicFontScale: (scale: 'md' | 'lg' | 'xl') => void;
  setDailyGoalXp: (goal: number) => void;
  setQuickRefOpen: (open: boolean) => void;
  setActiveContext: (ctx: ActiveCourseContext) => void;

  completeLesson: (
    lessonId: string,
    scorePct: number,
    xpEarned: number,
    unlockSrsCardIds?: string[]
  ) => void;
  recordUnitQuizScore: (unitId: string, scorePct: number, xpEarned: number) => void;
  awardPracticeXp: (xpEarned: number) => void;
  reviewSrsCard: (cardId: string, rating: ReviewRating) => void;
  ensureSrsCardUnlocked: (cardId: string) => void;
  toggleBookmarkBayt: (baytId: string) => void;
  toggleBookmarkFarsh: (farshId: string) => void;

  getSnapshot: () => LearnerProgressSnapshot;
  mergeRemoteSnapshot: (remote: LearnerProgressSnapshot) => void;
  importSnapshotJson: (raw: string) => { ok: boolean; error?: string };
  resetLocalProgress: () => void;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayIso(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function computeStreakAndDailyXp(
  state: Pick<LearnerProgressSnapshot, 'lastStudyDate' | 'streakDays' | 'dailyXpToday'>,
  xpDelta: number
): Pick<LearnerProgressSnapshot, 'lastStudyDate' | 'streakDays' | 'dailyXpToday'> {
  const today = getTodayIso();
  if (state.lastStudyDate === today) {
    return {
      lastStudyDate: today,
      streakDays: Math.max(1, state.streakDays),
      dailyXpToday: state.dailyXpToday + xpDelta,
    };
  }
  const yesterday = getYesterdayIso();
  const nextStreak = state.lastStudyDate === yesterday ? state.streakDays + 1 : 1;
  return {
    lastStudyDate: today,
    streakDays: nextStreak,
    dailyXpToday: xpDelta,
  };
}

export function mergeSnapshots(
  local: LearnerProgressSnapshot,
  remote: LearnerProgressSnapshot
): LearnerProgressSnapshot {
  const completedSet = new Set([...local.completedLessonIds, ...remote.completedLessonIds]);

  const lessonBestScores: Record<string, number> = { ...local.lessonBestScores };
  for (const [k, v] of Object.entries(remote.lessonBestScores || {})) {
    lessonBestScores[k] = Math.max(lessonBestScores[k] ?? 0, v);
  }

  const unitQuizBestScores: Record<string, number> = { ...local.unitQuizBestScores };
  for (const [k, v] of Object.entries(remote.unitQuizBestScores || {})) {
    unitQuizBestScores[k] = Math.max(unitQuizBestScores[k] ?? 0, v);
  }

  const srsState: Record<string, SrsCardState> = { ...local.srsState };
  for (const [cardId, rCard] of Object.entries(remote.srsState || {})) {
    const lCard = srsState[cardId];
    if (!lCard || (rCard.lastReviewedAt ?? 0) > (lCard.lastReviewedAt ?? 0)) {
      srsState[cardId] = rCard;
    }
  }

  const bookmarksBayt = new Set([...local.bookmarkedBaytIds, ...remote.bookmarkedBaytIds]);
  const bookmarksFarsh = new Set([
    ...(local.bookmarkedFarshIds || []),
    ...(remote.bookmarkedFarshIds || []),
  ]);

  const localDate = local.lastStudyDate ?? '';
  const remoteDate = remote.lastStudyDate ?? '';
  let lastStudyDate = local.lastStudyDate;
  let dailyXpToday = local.dailyXpToday;
  if (remoteDate > localDate) {
    lastStudyDate = remote.lastStudyDate;
    dailyXpToday = remote.dailyXpToday;
  } else if (remoteDate === localDate) {
    dailyXpToday = Math.max(local.dailyXpToday, remote.dailyXpToday);
  }

  return {
    completedLessonIds: Array.from(completedSet).slice(0, 200),
    lessonBestScores,
    unitQuizBestScores,
    xp: Math.max(local.xp, remote.xp),
    streakDays: Math.max(local.streakDays, remote.streakDays),
    lastStudyDate,
    dailyXpToday,
    dailyGoalXp:
      remote.updatedAt > local.updatedAt ? remote.dailyGoalXp : local.dailyGoalXp,
    srsState,
    bookmarkedBaytIds: Array.from(bookmarksBayt).slice(0, 500),
    bookmarkedFarshIds: Array.from(bookmarksFarsh).slice(0, 500),
    updatedAt: Math.max(local.updatedAt, remote.updatedAt),
  };
}

const INITIAL_PROGRESS: LearnerProgressSnapshot = {
  completedLessonIds: [],
  lessonBestScores: {},
  unitQuizBestScores: {},
  xp: 0,
  streakDays: 0,
  lastStudyDate: null,
  dailyXpToday: 0,
  dailyGoalXp: 50,
  srsState: {},
  bookmarkedBaytIds: [],
  bookmarkedFarshIds: [],
  updatedAt: 0,
};

export const useCourseStore = create<CourseStoreState>()(
  persist(
    (set, get) => ({
      ...INITIAL_PROGRESS,
      theme: 'light',
      scholarlyMode: 'full',
      verseNumbering: 'kufi',
      showArabicSharh: false,
      showTransliteration: true,
      arabicFontScale: 'lg',
      quickRefOpen: false,
      activeContext: { page: 'home' },

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
      setScholarlyMode: (scholarlyMode) => set({ scholarlyMode }),
      toggleScholarlyMode: () =>
        set((s) => ({
          scholarlyMode: s.scholarlyMode === 'full' ? 'primary_only' : 'full',
        })),
      setVerseNumbering: (verseNumbering) => set({ verseNumbering }),
      setShowArabicSharh: (showArabicSharh) => set({ showArabicSharh }),
      setShowTransliteration: (showTransliteration) => set({ showTransliteration }),
      setArabicFontScale: (arabicFontScale) => set({ arabicFontScale }),
      setDailyGoalXp: (goal) =>
        set({
          dailyGoalXp: Math.max(10, Math.min(500, Math.round(goal))),
          updatedAt: Date.now(),
        }),
      setQuickRefOpen: (quickRefOpen) => set({ quickRefOpen }),
      setActiveContext: (activeContext) => set({ activeContext }),

      completeLesson: (lessonId, scorePct, xpEarned, unlockSrsCardIds = []) =>
        set((s) => {
          const alreadyCompleted = s.completedLessonIds.includes(lessonId);
          const completedLessonIds = alreadyCompleted
            ? s.completedLessonIds
            : [...s.completedLessonIds, lessonId];
          const prevBest = s.lessonBestScores[lessonId] ?? 0;
          const lessonBestScores = {
            ...s.lessonBestScores,
            [lessonId]: Math.max(prevBest, Math.round(scorePct)),
          };
          const award = alreadyCompleted ? Math.round(xpEarned * 0.25) : xpEarned;
          const streakPatch = computeStreakAndDailyXp(s, award);
          const srsState = { ...s.srsState };
          const now = Date.now();
          for (const cid of unlockSrsCardIds) {
            if (!srsState[cid]) {
              srsState[cid] = createInitialSrsState(cid, now);
            }
          }
          return {
            completedLessonIds,
            lessonBestScores,
            xp: s.xp + award,
            ...streakPatch,
            srsState,
            updatedAt: now,
          };
        }),

      recordUnitQuizScore: (unitId, scorePct, xpEarned) =>
        set((s) => {
          const prevBest = s.unitQuizBestScores[unitId] ?? 0;
          const isFirstPass = prevBest < 80 && scorePct >= 80;
          const award = isFirstPass ? xpEarned : Math.round(xpEarned * 0.35);
          const streakPatch = computeStreakAndDailyXp(s, award);
          return {
            unitQuizBestScores: {
              ...s.unitQuizBestScores,
              [unitId]: Math.max(prevBest, Math.round(scorePct)),
            },
            xp: s.xp + award,
            ...streakPatch,
            updatedAt: Date.now(),
          };
        }),

      awardPracticeXp: (xpEarned) =>
        set((s) => {
          const streakPatch = computeStreakAndDailyXp(s, xpEarned);
          return {
            xp: s.xp + xpEarned,
            ...streakPatch,
            updatedAt: Date.now(),
          };
        }),

      reviewSrsCard: (cardId, rating) =>
        set((s) => {
          const now = Date.now();
          const current = s.srsState[cardId] ?? createInitialSrsState(cardId, now);
          const next = reviewSm2Card(current, rating, now);
          const xpAward = rating === 'again' ? 2 : 5;
          const streakPatch = computeStreakAndDailyXp(s, xpAward);
          return {
            srsState: { ...s.srsState, [cardId]: next },
            xp: s.xp + xpAward,
            ...streakPatch,
            updatedAt: now,
          };
        }),

      ensureSrsCardUnlocked: (cardId) =>
        set((s) => {
          if (s.srsState[cardId]) return s;
          return {
            srsState: { ...s.srsState, [cardId]: createInitialSrsState(cardId) },
            updatedAt: Date.now(),
          };
        }),

      toggleBookmarkBayt: (baytId) =>
        set((s) => {
          const exists = s.bookmarkedBaytIds.includes(baytId);
          return {
            bookmarkedBaytIds: exists
              ? s.bookmarkedBaytIds.filter((id) => id !== baytId)
              : [...s.bookmarkedBaytIds, baytId].slice(0, 500),
            updatedAt: Date.now(),
          };
        }),

      toggleBookmarkFarsh: (farshId) =>
        set((s) => {
          const exists = s.bookmarkedFarshIds.includes(farshId);
          return {
            bookmarkedFarshIds: exists
              ? s.bookmarkedFarshIds.filter((id) => id !== farshId)
              : [...s.bookmarkedFarshIds, farshId].slice(0, 500),
            updatedAt: Date.now(),
          };
        }),

      getSnapshot: () => {
        const s = get();
        return {
          completedLessonIds: s.completedLessonIds,
          lessonBestScores: s.lessonBestScores,
          unitQuizBestScores: s.unitQuizBestScores,
          xp: s.xp,
          streakDays: s.streakDays,
          lastStudyDate: s.lastStudyDate,
          dailyXpToday: s.dailyXpToday,
          dailyGoalXp: s.dailyGoalXp,
          srsState: s.srsState,
          bookmarkedBaytIds: s.bookmarkedBaytIds,
          bookmarkedFarshIds: s.bookmarkedFarshIds,
          updatedAt: s.updatedAt,
        };
      },

      mergeRemoteSnapshot: (remote) =>
        set((s) => {
          const merged = mergeSnapshots(s.getSnapshot(), remote);
          return { ...merged };
        }),

      importSnapshotJson: (raw) => {
        try {
          const parsed = JSON.parse(raw) as Partial<LearnerProgressSnapshot>;
          if (!parsed || typeof parsed !== 'object') {
            return { ok: false, error: 'Invalid backup JSON format.' };
          }
          const remote: LearnerProgressSnapshot = {
            completedLessonIds: Array.isArray(parsed.completedLessonIds)
              ? parsed.completedLessonIds.filter((x): x is string => typeof x === 'string')
              : [],
            lessonBestScores:
              parsed.lessonBestScores && typeof parsed.lessonBestScores === 'object'
                ? parsed.lessonBestScores
                : {},
            unitQuizBestScores:
              parsed.unitQuizBestScores && typeof parsed.unitQuizBestScores === 'object'
                ? parsed.unitQuizBestScores
                : {},
            xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
            streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
            lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
            dailyXpToday: typeof parsed.dailyXpToday === 'number' ? parsed.dailyXpToday : 0,
            dailyGoalXp: typeof parsed.dailyGoalXp === 'number' ? parsed.dailyGoalXp : 50,
            srsState: parsed.srsState && typeof parsed.srsState === 'object' ? parsed.srsState : {},
            bookmarkedBaytIds: Array.isArray(parsed.bookmarkedBaytIds)
              ? parsed.bookmarkedBaytIds.filter((x): x is string => typeof x === 'string')
              : [],
            bookmarkedFarshIds: Array.isArray(parsed.bookmarkedFarshIds)
              ? parsed.bookmarkedFarshIds.filter((x): x is string => typeof x === 'string')
              : [],
            updatedAt: Date.now(),
          };
          set((s) => mergeSnapshots(s.getSnapshot(), remote));
          return { ok: true };
        } catch {
          return { ok: false, error: 'Could not parse backup file.' };
        }
      },

      resetLocalProgress: () =>
        set({
          ...INITIAL_PROGRESS,
          updatedAt: Date.now(),
        }),
    }),
    {
      name: 'qaloon-academy-v1',
      partialize: (s) => ({
        completedLessonIds: s.completedLessonIds,
        lessonBestScores: s.lessonBestScores,
        unitQuizBestScores: s.unitQuizBestScores,
        xp: s.xp,
        streakDays: s.streakDays,
        lastStudyDate: s.lastStudyDate,
        dailyXpToday: s.dailyXpToday,
        dailyGoalXp: s.dailyGoalXp,
        srsState: s.srsState,
        bookmarkedBaytIds: s.bookmarkedBaytIds,
        bookmarkedFarshIds: s.bookmarkedFarshIds,
        updatedAt: s.updatedAt,
        theme: s.theme,
        scholarlyMode: s.scholarlyMode,
        verseNumbering: s.verseNumbering,
        showArabicSharh: s.showArabicSharh,
        showTransliteration: s.showTransliteration,
        arabicFontScale: s.arabicFontScale,
      }),
    }
  )
);
