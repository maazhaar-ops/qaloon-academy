'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { User } from 'firebase/auth';
import {
  pushProgressToFirestore,
  signInWithGooglePopup,
  signOutGoogle,
  subscribeToAuthAndProgress,
} from '@/lib/firebase/sync';
import { useCourseStore } from '@/store/use-course-store';

interface AcademyAuthContextValue {
  user: User | null;
  authLoading: boolean;
  syncStatus: 'local' | 'syncing' | 'synced' | 'error';
  authError: string | null;
  standaloneUrl: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AcademyAuthContext = createContext<AcademyAuthContextValue>({
  user: null,
  authLoading: true,
  syncStatus: 'local',
  authError: null,
  standaloneUrl: null,
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

export function useAcademyAuth() {
  return useContext(AcademyAuthContext);
}

export function AcademyProvider({ children }: { children: ReactNode }) {
  const theme = useCourseStore((s) => s.theme);
  const updatedAt = useCourseStore((s) => s.updatedAt);
  const mergeRemoteSnapshot = useCourseStore((s) => s.mergeRemoteSnapshot);

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced' | 'error'>('local');
  const [authError, setAuthError] = useState<string | null>(null);
  const [standaloneUrl, setStandaloneUrl] = useState<string | null>(null);

  const lastPushedAtRef = useRef<number>(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Ignore registration errors in restricted preview frames
      });
    }
  }, []);

  useEffect(() => {
    const unsub = subscribeToAuthAndProgress(
      (nextUser) => {
        setUser(nextUser);
        setAuthLoading(false);
        setSyncStatus(nextUser ? 'synced' : 'local');
      },
      (remoteSnapshot) => {
        mergeRemoteSnapshot(remoteSnapshot);
        setSyncStatus('synced');
      }
    );
    return unsub;
  }, [mergeRemoteSnapshot]);

  useEffect(() => {
    if (!user || updatedAt === 0 || updatedAt <= lastPushedAtRef.current) return;

    const timer = window.setTimeout(() => {
      const snapshot = useCourseStore.getState().getSnapshot();
      setSyncStatus('syncing');
      pushProgressToFirestore(user.uid, snapshot)
        .then(() => {
          lastPushedAtRef.current = snapshot.updatedAt;
          setSyncStatus('synced');
        })
        .catch(() => {
          setSyncStatus('error');
        });
    }, 650);

    return () => window.clearTimeout(timer);
  }, [user, updatedAt]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    setStandaloneUrl(null);
    const result = await signInWithGooglePopup();
    if (result.needsStandaloneBrowser && result.standaloneUrl) {
      setStandaloneUrl(result.standaloneUrl);
      setAuthError(result.errorMessage ?? null);
      return;
    }
    if (result.errorMessage) {
      setAuthError(result.errorMessage);
      return;
    }
    if (result.user) {
      const snapshot = useCourseStore.getState().getSnapshot();
      setSyncStatus('syncing');
      try {
        await pushProgressToFirestore(result.user.uid, {
          ...snapshot,
          updatedAt: Date.now(),
        });
        setSyncStatus('synced');
      } catch {
        setSyncStatus('error');
      }
    }
  }, []);

  const signOut = useCallback(async () => {
    await signOutGoogle();
    setUser(null);
    setSyncStatus('local');
  }, []);

  return (
    <AcademyAuthContext.Provider
      value={{
        user,
        authLoading,
        syncStatus,
        authError,
        standaloneUrl,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </AcademyAuthContext.Provider>
  );
}
