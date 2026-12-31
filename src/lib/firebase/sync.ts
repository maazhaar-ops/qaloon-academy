'use client';

import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { doc, onSnapshot, setDoc, type Unsubscribe } from 'firebase/firestore';
import { getFirebaseClient, handleFirestoreError, OperationType } from './client';
import type { LearnerProgressSnapshot } from '@/types/qaloon';

export interface AuthSignInResult {
  user?: User;
  needsStandaloneBrowser?: boolean;
  standaloneUrl?: string;
  errorMessage?: string;
}

export function getStandaloneBrowserUrl(): string {
  if (typeof window === 'undefined') return '/';
  const u = new URL(window.location.href);
  if (u.hostname === '127.0.0.1') {
    u.hostname = 'localhost';
  }
  return u.toString();
}

export function isEmbeddedFrame(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export async function signInWithGooglePopup(): Promise<AuthSignInResult> {
  if (typeof window !== 'undefined') {
    const standaloneUrl = new URL(window.location.href);
    if (standaloneUrl.hostname === '127.0.0.1') {
      standaloneUrl.hostname = 'localhost';
      window.location.replace(standaloneUrl.toString());
      return {};
    }
    if (isEmbeddedFrame()) {
      return {
        needsStandaloneBrowser: true,
        standaloneUrl: standaloneUrl.toString(),
        errorMessage: 'Open Qaloon Academy in a standalone browser tab to sign in with Google.',
      };
    }
  }

  try {
    const { auth } = getFirebaseClient();
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(auth, provider);
    return { user: cred.user };
  } catch (err: unknown) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: string }).code)
        : '';
    if (
      code === 'auth/popup-blocked' ||
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request' ||
      code === 'auth/unauthorized-domain'
    ) {
      return {
        needsStandaloneBrowser: true,
        standaloneUrl: getStandaloneBrowserUrl(),
        errorMessage:
          code === 'auth/unauthorized-domain'
            ? 'Sign-in domain is still propagating or blocked in this frame. Open in a browser tab or retry in 60 seconds.'
            : 'Google Sign-In popup was blocked or closed. Open this page in a new browser tab to sign in.',
      };
    }
    return {
      errorMessage: err instanceof Error ? err.message : 'Unable to sign in right now.',
    };
  }
}

export async function signOutGoogle(): Promise<void> {
  const { auth } = getFirebaseClient();
  await firebaseSignOut(auth);
}

export function subscribeToAuthAndProgress(
  onUser: (user: User | null) => void,
  onRemoteSnapshot: (snapshot: LearnerProgressSnapshot) => void
): () => void {
  const { auth, db } = getFirebaseClient();
  let unsubDoc: Unsubscribe | null = null;

  const unsubAuth = onAuthStateChanged(auth, (user) => {
    unsubDoc?.();
    unsubDoc = null;
    onUser(user);

    if (!user) return;

    const path = `learnerProgress/${user.uid}`;
    const ref = doc(db, 'learnerProgress', user.uid);
    unsubDoc = onSnapshot(
      ref,
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data();
        if (!data) return;
        onRemoteSnapshot({
          completedLessonIds: Array.isArray(data.completedLessonIds) ? data.completedLessonIds : [],
          lessonBestScores:
            data.lessonBestScores && typeof data.lessonBestScores === 'object'
              ? data.lessonBestScores
              : {},
          unitQuizBestScores:
            data.unitQuizBestScores && typeof data.unitQuizBestScores === 'object'
              ? data.unitQuizBestScores
              : {},
          xp: typeof data.xp === 'number' ? data.xp : 0,
          streakDays: typeof data.streakDays === 'number' ? data.streakDays : 0,
          lastStudyDate:
            typeof data.lastStudyDate === 'string' && data.lastStudyDate ? data.lastStudyDate : null,
          dailyXpToday: typeof data.dailyXpToday === 'number' ? data.dailyXpToday : 0,
          dailyGoalXp: typeof data.dailyGoalXp === 'number' ? data.dailyGoalXp : 50,
          srsState: data.srsState && typeof data.srsState === 'object' ? data.srsState : {},
          bookmarkedBaytIds: Array.isArray(data.bookmarkedBaytIds) ? data.bookmarkedBaytIds : [],
          bookmarkedFarshIds: Array.isArray(data.bookmarkedFarshIds) ? data.bookmarkedFarshIds : [],
          updatedAt: typeof data.updatedAt === 'number' ? data.updatedAt : Date.now(),
        });
      },
      (err) => {
        if (String(err.message).includes('the client is offline')) {
          console.warn('Cloud sync offline; continuing with local progress.');
          return;
        }
        handleFirestoreError(err, OperationType.GET, path);
      }
    );
  });

  return () => {
    unsubDoc?.();
    unsubAuth();
  };
}

export async function pushProgressToFirestore(
  userId: string,
  snapshot: LearnerProgressSnapshot
): Promise<void> {
  const { db } = getFirebaseClient();
  const path = `learnerProgress/${userId}`;
  const ref = doc(db, 'learnerProgress', userId);
  try {
    await setDoc(
      ref,
      {
        ownerId: userId,
        completedLessonIds: snapshot.completedLessonIds.slice(0, 200),
        lessonBestScores: snapshot.lessonBestScores,
        unitQuizBestScores: snapshot.unitQuizBestScores,
        xp: Math.max(0, Math.floor(snapshot.xp)),
        streakDays: Math.max(0, Math.floor(snapshot.streakDays)),
        lastStudyDate: snapshot.lastStudyDate ?? '',
        dailyXpToday: Math.max(0, Math.floor(snapshot.dailyXpToday)),
        dailyGoalXp: Math.max(10, Math.min(500, Math.floor(snapshot.dailyGoalXp))),
        srsState: snapshot.srsState,
        bookmarkedBaytIds: snapshot.bookmarkedBaytIds.slice(0, 500),
        bookmarkedFarshIds: snapshot.bookmarkedFarshIds.slice(0, 500),
        updatedAt: snapshot.updatedAt || Date.now(),
      },
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}
