'use client';

import { useCallback } from 'react';
import { useCourseStore } from '@/store/use-course-store';
import { ShakeFixClient } from './ShakeFixClient';

const DEFAULT_SHAKEFIX_URL = 'https://shakefix-app.cloud.run';
const DEFAULT_SHAKEFIX_KEY = 'sf_live_CDsCr0CFtuZq9Mfs1b8EXEnO';

export function AcademyShakeFix() {
  const endpoint = process.env.NEXT_PUBLIC_SHAKEFIX_URL || DEFAULT_SHAKEFIX_URL;
  const projectKey = process.env.NEXT_PUBLIC_SHAKEFIX_KEY || DEFAULT_SHAKEFIX_KEY;

  const getContext = useCallback(() => {
    const state = useCourseStore.getState();
    return {
      app: 'qaloon-academy',
      route: typeof window !== 'undefined' ? window.location.pathname : '/',
      unitId: state.activeContext.unitId,
      lessonId: state.activeContext.lessonId,
      stepIndex: state.activeContext.stepIndex,
      baytNumber: state.activeContext.baytNumber,
      surahNumber: state.activeContext.surahNumber,
      scholarlyMode: state.scholarlyMode,
      verseNumbering: state.verseNumbering,
      completedLessons: state.completedLessonIds.length,
      xp: state.xp,
      theme: state.theme,
      arabicFontScale: state.arabicFontScale,
    };
  }, []);

  return (
    <ShakeFixClient
      endpoint={endpoint}
      projectKey={projectKey || undefined}
      appVersion="1.0.0"
      accent="#1b5e4a"
      categories={[
        'Scholarly / Qaloon Ruling',
        'Brackets / Footnote Note',
        'Farsh / Verse Numbering',
        'UI / Layout Bug',
        'Feature Idea',
      ]}
      getContext={getContext}
    />
  );
}