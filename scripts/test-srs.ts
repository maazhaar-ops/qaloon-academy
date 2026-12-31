import assert from 'node:assert/strict';
import { createInitialSrsState, isCardDue, reviewSm2Card } from '../src/lib/srs/sm2';
import { mergeSnapshots } from '../src/store/use-course-store';
import type { LearnerProgressSnapshot } from '../src/types/qaloon';

console.log('Testing SM-2 spaced repetition and snapshot merging...');

const now = 1_700_000_000_000;
const card0 = createInitialSrsState('srs-u0-nafi-bio', now);
assert.equal(isCardDue(card0, now), true);

const card1 = reviewSm2Card(card0, 'good', now);
assert.equal(card1.repetitions, 1);
assert.equal(card1.intervalDays, 1);
assert.equal(isCardDue(card1, now + 1000), false);

const card2 = reviewSm2Card(card1, 'good', now + 86_400_000);
assert.equal(card2.repetitions, 2);
assert.equal(card2.intervalDays, 6);

const card3 = reviewSm2Card(card2, 'easy', now + 7 * 86_400_000);
assert.ok(card3.intervalDays > 6);

const lapsed = reviewSm2Card(card3, 'again', now + 20 * 86_400_000);
assert.equal(lapsed.repetitions, 0);
assert.equal(lapsed.intervalDays, 0);

// Deterministic merge test including bookmarkedFarshIds
const local: LearnerProgressSnapshot = {
  completedLessonIds: ['u0-l1', 'u1-l1'],
  lessonBestScores: { 'u0-l1': 80 },
  unitQuizBestScores: { 'unit-0': 75 },
  xp: 120,
  streakDays: 3,
  lastStudyDate: '2026-12-30',
  dailyXpToday: 40,
  dailyGoalXp: 50,
  srsState: { 'srs-u0-nafi-bio': card1 },
  bookmarkedBaytIds: ['bayt_nafi_muqaddimah_12'],
  bookmarkedFarshIds: ['farsh-1-4-1'],
  updatedAt: 1000,
};

const remote: LearnerProgressSnapshot = {
  completedLessonIds: ['u0-l1', 'u0-l2'],
  lessonBestScores: { 'u0-l1': 100, 'u0-l2': 90 },
  unitQuizBestScores: { 'unit-0': 100 },
  xp: 200,
  streakDays: 5,
  lastStudyDate: '2026-12-31',
  dailyXpToday: 60,
  dailyGoalXp: 100,
  srsState: { 'srs-u0-nafi-bio': card2 },
  bookmarkedBaytIds: ['bayt_qaloon_muqaddimah_13'],
  bookmarkedFarshIds: ['farsh-2-186-1'],
  updatedAt: 2000,
};

const merged = mergeSnapshots(local, remote);
assert.equal(merged.completedLessonIds.length, 3);
assert.equal(merged.lessonBestScores['u0-l1'], 100);
assert.equal(merged.unitQuizBestScores['unit-0'], 100);
assert.equal(merged.xp, 200);
assert.equal(merged.streakDays, 5);
assert.equal(merged.lastStudyDate, '2026-12-31');
assert.equal(merged.dailyGoalXp, 100);
assert.equal(merged.srsState['srs-u0-nafi-bio'].repetitions, 2);
assert.equal(merged.bookmarkedBaytIds.length, 2);
assert.equal(merged.bookmarkedFarshIds.length, 2);

console.log('PASS: SM-2 progression, lapse handling, and snapshot merging verified.');
