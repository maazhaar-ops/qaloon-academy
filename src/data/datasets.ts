import farshRaw from './generated/farsh-114.json';
import verseCountsRaw from './generated/verse-counts-kufi-madani1.json';
import tafarrudatRaw from './generated/tafarrudat-34.json';
import matnRaw from './generated/matn-qaloon.json';
import type {
  FarshEntry,
  QaloonBayt,
  SurahSummaryMeta,
  TafarrudEntry,
  VerseCountDiff,
} from '@/types/qaloon';

export const FARSH_SURAHS: SurahSummaryMeta[] = farshRaw.surahs as SurahSummaryMeta[];
export const FARSH_ENTRIES: FarshEntry[] = farshRaw.entries as FarshEntry[];

export const VERSE_COUNTS_META = {
  kufiTotal: verseCountsRaw.kufiTotal as number,
  madani1Total: verseCountsRaw.madani1Total as number,
  diffs: verseCountsRaw.diffs as VerseCountDiff[],
};

export const TAFARRUDAT_34: TafarrudEntry[] = tafarrudatRaw as TafarrudEntry[];
export const MATN_QALOON: QaloonBayt[] = matnRaw as QaloonBayt[];

export const MATN_BY_ID: Record<string, QaloonBayt> = Object.fromEntries(
  MATN_QALOON.map((b) => [b.id, b])
);
