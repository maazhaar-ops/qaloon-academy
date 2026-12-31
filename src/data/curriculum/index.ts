import type { CourseLesson, CourseUnit } from '@/types/qaloon';
import { UNIT_0 } from './unit-0';
import { UNIT_1 } from './unit-1';
import { UNIT_2 } from './unit-2';
import { UNIT_3 } from './unit-3';
import { UNIT_4 } from './unit-4';
import { UNIT_5 } from './unit-5';
import { UNIT_6 } from './unit-6';
import { UNIT_7 } from './unit-7';
import { UNIT_8 } from './unit-8';

export const COURSE_UNITS: CourseUnit[] = [
  UNIT_0,
  UNIT_1,
  UNIT_2,
  UNIT_3,
  UNIT_4,
  UNIT_5,
  UNIT_6,
  UNIT_7,
  UNIT_8,
];

export const ALL_LESSONS: CourseLesson[] = COURSE_UNITS.flatMap((u) => u.lessons);

export function getUnitById(unitId: string): CourseUnit | undefined {
  return COURSE_UNITS.find((u) => u.id === unitId);
}

export function getLessonById(lessonId: string): CourseLesson | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}

export function getLessonWithUnit(lessonId: string): {
  lesson: CourseLesson;
  unit: CourseUnit;
  nextLesson?: CourseLesson;
} | null {
  for (let i = 0; i < ALL_LESSONS.length; i++) {
    const lesson = ALL_LESSONS[i];
    if (lesson.id === lessonId) {
      const unit = COURSE_UNITS.find((u) => u.id === lesson.unitId)!;
      return { lesson, unit, nextLesson: ALL_LESSONS[i + 1] };
    }
  }
  return null;
}
