export type ScholarlyMode = 'full' | 'primary_only';
export type VerseNumberingMode = 'kufi' | 'madani1';

export type FootnoteCategory =
  | 'secondary_face'
  | 'taysir_divergence'
  | 'biographical_source'
  | 'tahrir_note'
  | 'verse_count';

export interface ScholarlyFootnote {
  id: string;
  label: string;
  category: FootnoteCategory;
  textEn: string;
  arabicQuote?: string;
  sourceCitation: string;
}

export interface AnnotatedRuleText {
  primaryEn: string;
  primaryAr?: string;
  secondaryBracketEn?: string;
  secondaryBracketAr?: string;
  footnoteIds?: string[];
}

export interface RamzTokenHighlight {
  token: string;
  ramzCode: string;
  meaningEn: string;
  hemistich?: 'sadr' | 'ajuz' | 'both';
}

export type QaloonMatnCategory =
  | 'muqaddimah'
  | 'basmalah_mim'
  | 'ha_kinayah'
  | 'madd_qasr'
  | 'hamzatayn'
  | 'hamz_mufrad_naql'
  | 'idgham_sakt'
  | 'imalah_raat'
  | 'yaat'
  | 'farsh_key'
  | 'tahrirat_poetry';

export interface QaloonBayt {
  id: string;
  baytNumber: number;
  category: QaloonMatnCategory;
  chapterAr: string;
  chapterEn: string;
  sadr: string;
  ajuz: string;
  highlightedRumuz: RamzTokenHighlight[];
  sharhEn: string;
  sharhAr: string;
  qaloonTakeaway: string;
  secondaryBracketEn?: string;
  footnoteIds?: string[];
  source: 'al-shatibiyyah' | 'al-badri-tahrirat' | 'hirz-tahrirat';
}

export interface GlossaryEntry {
  id: string;
  term: string;
  arabic: string;
  shortDef: string;
  plainEnglish: string;
  exampleAr?: string;
  exampleEn?: string;
  category:
    | 'foundation'
    | 'rumuz'
    | 'madd'
    | 'hamzah'
    | 'merging'
    | 'shading'
    | 'stopping'
    | 'tahrirat';
}

export type FarshRuleCategory =
  | 'mim_al_jam'
  | 'madd_ana'
  | 'ha_al_kinayah'
  | 'hamzatayn_one'
  | 'hamzatayn_two'
  | 'hamz_mufrad'
  | 'naql'
  | 'idgham_sakt'
  | 'imalah_taqlil'
  | 'iltiqa_sakinayn'
  | 'yaat_idafah'
  | 'yaat_zawaid'
  | 'huwa_hiya'
  | 'recurring_farsh'
  | 'tafarrud'
  | 'specific_farsh';

export interface FarshEntry {
  id: string;
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahKufi: number;
  ayahMadani1: number;
  hafsAr: string;
  qaloonAr: string;
  explanationAr: string;
  explanationEn: string;
  category: FarshRuleCategory;
  isKhulf: boolean;
  secondaryBracketEn?: string;
  isTafarrud: boolean;
  footnoteIds?: string[];
  baytRef?: number;
}

export interface SurahSummaryMeta {
  surahNumber: number;
  nameAr: string;
  nameEn: string;
  kufiCount: number;
  madani1Count: number;
  farshCount: number;
  hasNoKhilaf: boolean;
}

export interface VerseCountDiff {
  id: string;
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  verseHeadAr: string;
  countedBy: 'kufi_only' | 'madani1_only';
  kufiNumber?: number;
  madani1Number?: number;
  abuJafarVsShaybahNote?: string;
}

export interface TafarrudEntry {
  id: string;
  surahLabelAr: string;
  surahNumber: number; // 0 for "everywhere"
  ayahRef: string;
  wordAr: string;
  attributableTo: 'nafi' | 'qaloon';
  explanationAr: string;
  explanationEn: string;
  secondaryBracketEn?: string;
  footnoteIds?: string[];
}

export interface SajdahEntry {
  order: number;
  surahNumber: number;
  surahNameEn: string;
  surahNameAr: string;
  ayahKufi: number;
  ayahMadani1: number;
  noteEn: string;
}

export interface HafsVariantItem {
  label: string;
  badgeTone: 'emerald' | 'amber' | 'rose' | 'sky' | 'purple' | 'neutral';
  arabic: string;
  transliteration: string;
  explanation: string;
  secondaryBracketEn?: string;
  footnoteIds?: string[];
  readers: Array<{ name: string; ramz?: string }>;
}

export interface ConceptStep {
  type: 'concept';
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  analogy?: string;
  keyPoints: AnnotatedRuleText[];
  glossaryIds?: string[];
}

export interface HafsCompareStep {
  type: 'hafs_compare';
  id: string;
  title: string;
  ayahRef: string;
  intro: string;
  hafsBaseline: {
    arabic: string;
    transliteration: string;
    explanation: string;
  };
  variants: HafsVariantItem[];
  glossaryIds?: string[];
}

export interface HarakatBarItem {
  label: string;
  counts: 2 | 4 | 6;
  readers: string;
  note?: string;
}

export interface TransformStepItem {
  stage: string;
  arabic: string;
  transliteration: string;
  note: string;
}

export interface IsnadNodeItem {
  generation: string;
  nameEn: string;
  nameAr: string;
  years?: string;
  note: string;
  highlight?: boolean;
}

export interface VisualRuleStep {
  type: 'visual_rule';
  id: string;
  title: string;
  subtitle: string;
  kind: 'harakat_bars' | 'vowel_spectrum' | 'word_transform' | 'isnad_chain';
  harakatBars?: HarakatBarItem[];
  spectrumExample?: {
    wordAr: string;
    fathLabel: string;
    taqlilLabel: string;
    imalahLabel: string;
    readersNote: string;
  };
  transforms?: TransformStepItem[];
  isnadChain?: IsnadNodeItem[];
  glossaryIds?: string[];
}

export interface BaytSpotlightStep {
  type: 'bayt_spotlight';
  id: string;
  title: string;
  plainEnglishGuide: string;
  baytIds: string[];
  focusTip?: string;
  glossaryIds?: string[];
}

export interface ReadingChallengeStep {
  type: 'reading_challenge';
  id: string;
  prompt: string;
  ayahRef: string;
  wordAr: string;
  hafsNote: string;
  options: Array<{
    id: string;
    label: string;
    arabic?: string;
    transliteration?: string;
  }>;
  correctOptionId: string;
  explanation: string;
  secondaryBracketEn?: string;
  footnoteIds?: string[];
}

export interface TahrirCheckStep {
  type: 'tahrir_check';
  id: string;
  prompt: string;
  ayahAr: string;
  ayahRef: string;
  options: Array<{
    id: string;
    label: string;
    sublabel?: string;
  }>;
  correctOptionId: string;
  explanation: string;
  footnoteIds?: string[];
}

export type LessonStep =
  | ConceptStep
  | HafsCompareStep
  | VisualRuleStep
  | BaytSpotlightStep
  | ReadingChallengeStep
  | TahrirCheckStep;

export interface CourseLesson {
  id: string;
  unitId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  xpReward: number;
  baytRange?: string;
  steps: LessonStep[];
  unlocksSrsCardIds?: string[];
}

export interface QuizQuestion {
  id: string;
  kind: 'biography' | 'usul' | 'reading' | 'tahrir';
  prompt: string;
  arabicContext?: string;
  ayahRef?: string;
  options: Array<{ id: string; label: string; sublabel?: string }>;
  correctOptionId: string;
  explanation: string;
  footnoteIds?: string[];
}

export interface CourseUnit {
  id: string;
  order: number;
  title: string;
  titleAr: string;
  subtitle: string;
  scopeBadge: string;
  estimatedMinutes: number;
  colorTone: 'emerald' | 'amber' | 'teal' | 'sky' | 'purple' | 'rose';
  lessons: CourseLesson[];
  masteryQuiz: QuizQuestion[];
}

export interface SrsCardDefinition {
  id: string;
  deck: 'biographies' | 'usul' | 'tahrirat' | 'yaat' | 'tafarrudat' | 'matn';
  frontTitle: string;
  frontArabic?: string;
  frontPrompt: string;
  backAnswer: string;
  backDetails: string;
  secondaryBracketEn?: string;
  baytRef?: string;
  unitId: string;
}

export interface SrsCardState {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  dueAt: number;
  lastReviewedAt: number;
}

export interface PracticeReadingChallenge {
  id: string;
  unitId: string;
  category: string;
  ayahRef: string;
  wordAr: string;
  hafsBaseline: string;
  prompt: string;
  options: Array<{ id: string; label: string; arabic?: string; transliteration?: string }>;
  correctOptionId: string;
  explanation: string;
  secondaryBracketEn?: string;
  footnoteIds?: string[];
}

export interface LearnerProgressSnapshot {
  completedLessonIds: string[];
  lessonBestScores: Record<string, number>;
  unitQuizBestScores: Record<string, number>;
  xp: number;
  streakDays: number;
  lastStudyDate: string | null;
  dailyXpToday: number;
  dailyGoalXp: number;
  srsState: Record<string, SrsCardState>;
  bookmarkedBaytIds: string[];
  bookmarkedFarshIds: string[];
  updatedAt: number;
}
