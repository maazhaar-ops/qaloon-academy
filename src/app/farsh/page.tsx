import type { Metadata } from 'next';
import { FarshExplorerClient } from '@/components/farsh/FarshExplorerClient';

export const metadata: Metadata = {
  title: '114-Surah Farsh Explorer — Qaloon Academy',
  description:
    'Search all 1,459 Tariq al-Shatibiyyah Farsh entries for Riwayat Qaloon across all 114 surahs with Kufi (6,236) vs. Madani I (6,214) verse numbering, 34 Tafarrudat, and 11 Sajdahs.',
};

export default function FarshPage() {
  return <FarshExplorerClient />;
}
