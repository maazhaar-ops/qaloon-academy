import { notFound } from 'next/navigation';
import { ALL_LESSONS, getLessonWithUnit } from '@/data/curriculum';
import { LessonPlayer } from '@/components/lesson/LessonPlayer';

export function generateStaticParams() {
  return ALL_LESSONS.map((l) => ({ lessonId: l.id }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const resolved = getLessonWithUnit(lessonId);
  if (!resolved) {
    notFound();
  }
  return (
    <LessonPlayer
      key={resolved.lesson.id}
      lesson={resolved.lesson}
      unit={resolved.unit}
      nextLesson={resolved.nextLesson}
    />
  );
}
