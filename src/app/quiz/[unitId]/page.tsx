import { notFound } from 'next/navigation';
import { COURSE_UNITS, getUnitById } from '@/data/curriculum';
import { UnitQuizPlayer } from '@/components/lesson/UnitQuizPlayer';

export function generateStaticParams() {
  return COURSE_UNITS.map((u) => ({ unitId: u.id }));
}

export default async function UnitQuizPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = await params;
  const unit = getUnitById(unitId);
  if (!unit) {
    notFound();
  }
  return <UnitQuizPlayer key={unit.id} unit={unit} />;
}
