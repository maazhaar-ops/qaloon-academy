import type { AnnotatedRuleText, SajdahEntry } from '@/types/qaloon';

export interface GuideExampleRow {
  ayahRef: string;
  hafsAr: string;
  qaloonPrimaryAr: string;
  qaloonSecondaryAr?: string;
  ruleSummaryEn: string;
  secondaryBracketEn?: string;
  footnoteIds?: string[];
}

export interface GuideChapter {
  id: string;
  order: number;
  title: string;
  titleAr: string;
  subtitle: string;
  baytRefs?: string;
  overview: AnnotatedRuleText;
  rules: AnnotatedRuleText[];
  examples: GuideExampleRow[];
  exceptionListTitle?: string;
  exceptions?: Array<{
    arabic: string;
    ayahRef: string;
    noteEn: string;
    secondaryBracketEn?: string;
    footnoteIds?: string[];
  }>;
}

export const QALOON_DIACRITIC_LEGEND = [
  {
    symbol: '۬',
    exampleAr: 'ءَٰا۬نذَرْتَهُمْ',
    nameEn: 'High Solid Dot (Tasheel)',
    nameAr: 'نقطة مسدودة فوق الألف',
    meaning: 'Soften (Tasheel) the hamzah between hamzah and alif/waw without a glottal stop.',
  },
  {
    symbol: '۪',
    exampleAr: 'أَٮ۪مَّةَ / ه۪ارٍ',
    nameEn: 'Low Solid Dot (Kasrah Tasheel / Major Imalah)',
    nameAr: 'نقطة مسدودة تحت الحرف',
    meaning: 'Below hamzah: Tasheel toward ya\'; below ha\' in ه۪ارٍ: full Major Imalah toward ya\'.',
  },
  {
    symbol: '۪',
    exampleAr: 'ٱلتَّوْر۪ىٰةَ / فَنِع۪مَّا',
    nameEn: 'Hollow Circle Below (Taqlil / Ikhtilas)',
    nameAr: 'دائرة خالية الوسط تحت الحرف',
    meaning: 'In التَّوْر۪ىٰةَ: Taqlil (midpoint shading between Fath & Imalah). In فَنِع۪مَّا: Ikhtilas (two-thirds vowel).',
  },
  {
    symbol: '۫',
    exampleAr: 'سِ۫ىٓءَ / تَأْمَ۫نَّا',
    nameEn: 'Hollow Diamond Above (Ishmam)',
    nameAr: 'مَعِين خالٍ فوق الحرف',
    meaning: 'Ishmam: blending 1/3 dammah + 2/3 kasrah in سِيءَ/سِيئَتْ, or silent lip-rounding in تَأْمَنَّا.',
  },
  {
    symbol: 'ٰ',
    exampleAr: 'ءَٰا۬نذَرْتَهُمْ',
    nameEn: 'Dagger Alif Between Hamzahs (Idkhal)',
    nameAr: 'ألف خنجرية للإدخال',
    meaning: '2-count inserted alif (Idkhal) separating two hamzahs inside one word.',
  },
  {
    symbol: 'ۥ / ۦ',
    exampleAr: 'عَلَيْهِمُۥ / ٱتَّبَعَنِۦ',
    nameEn: 'Small Waw / Small Ya\' (Silah & Ya\' Za\'idah)',
    nameAr: 'واو أو ياء صغيرة للصلة والزوائد',
    meaning: 'Small waw: 2-count Silah of Mim al-Jam\' (secondary face). Small ya\': affirmed Ya\' Za\'idah in wasl.',
  },
  {
    symbol: 'ۜ',
    exampleAr: 'مَالِيَهْۜ هَلَكَ',
    nameEn: 'Small Sin Above (Sakt)',
    nameAr: 'سين صغيرة للسكت',
    meaning: 'Brief breathless pause (Sakt) on مَالِيَهْ [69:28]; Qaloon omits Hafs\'s 4 other obligatory sakts.',
  },
];

export const QALOON_SAJDAHS_11: SajdahEntry[] = [
  { order: 1, surahNumber: 7, surahNameEn: 'Al-A\'raf', surahNameAr: 'الأعراف', ayahKufi: 206, ayahMadani1: 206, noteEn: 'Final verse of Al-A\'raf.' },
  { order: 2, surahNumber: 13, surahNameEn: 'Ar-Ra\'d', surahNameAr: 'الرعد', ayahKufi: 15, ayahMadani1: 15, noteEn: 'Unanimously marked.' },
  { order: 3, surahNumber: 16, surahNameEn: 'An-Nahl', surahNameAr: 'النحل', ayahKufi: 50, ayahMadani1: 50, noteEn: 'At the end of verse 50 (وَيَفْعَلُونَ مَا يُؤْمَرُونَ).' },
  { order: 4, surahNumber: 17, surahNameEn: 'Al-Isra\'', surahNameAr: 'الإسراء', ayahKufi: 109, ayahMadani1: 109, noteEn: 'Unanimously marked.' },
  { order: 5, surahNumber: 19, surahNameEn: 'Maryam', surahNameAr: 'مريم', ayahKufi: 58, ayahMadani1: 58, noteEn: 'Unanimously marked.' },
  { order: 6, surahNumber: 22, surahNameEn: 'Al-Hajj (1st only)', surahNameAr: 'الحج (الأولى فقط)', ayahKufi: 18, ayahMadani1: 18, noteEn: 'Qaloon\'s Maliki Mushaf marks ONLY the 1st prostration (18), NOT the 2nd (77).' },
  { order: 7, surahNumber: 25, surahNameEn: 'Al-Furqan', surahNameAr: 'الفرقان', ayahKufi: 60, ayahMadani1: 60, noteEn: 'Unanimously marked.' },
  { order: 8, surahNumber: 27, surahNameEn: 'An-Naml', surahNameAr: 'النمل', ayahKufi: 26, ayahMadani1: 26, noteEn: 'Marked at verse 26.' },
  { order: 9, surahNumber: 32, surahNameEn: 'As-Sajdah', surahNameAr: 'السجدة', ayahKufi: 15, ayahMadani1: 15, noteEn: 'Unanimously marked.' },
  { order: 10, surahNumber: 38, surahNameEn: 'Sad', surahNameAr: 'ص', ayahKufi: 24, ayahMadani1: 24, noteEn: 'Prostration of gratitude / Dawud عليه السلام.' },
  { order: 11, surahNumber: 41, surahNameEn: 'Fussilat', surahNameAr: 'فصلت', ayahKufi: 38, ayahMadani1: 37, noteEn: 'Marked at 38 Kufi (37 Madani I). The 3 Mufassal prostrations (An-Najm, Al-Inshiqaq, Al-\'Alaq) are omitted in Qaloon\'s Mushaf.' },
];

export const RECITATION_GUIDE_CHAPTERS: GuideChapter[] = [
  {
    id: 'ch-01-basmalah',
    order: 1,
    title: 'Isti\'adhah & Basmalah Between Surahs',
    titleAr: 'الاستعاذة والبسملة بين السورتين',
    subtitle: 'How Qaloon opens recitation and transitions between every pair of surahs.',
    baytRefs: 'Shatibiyyah vv. 95–107',
    overview: {
      primaryEn:
        'Qaloon recites the Isti\'adhah audibly (jahr) when opening public or instructional recitation, and affirms the Basmalah between every two surahs of the Quran—except between Al-Anfal and At-Tawbah (Bara\'ah), where Basmalah is omitted by scholarly consensus.',
      footnoteIds: ['fn-istiadhah-ikhfa'],
    },
    rules: [
      {
        primaryEn: 'Between any two surahs (other than Al-Anfal & At-Tawbah): affirm the Basmalah using any of the 3 permissible linkings—(1) pause on both ends, (2) pause after Surah 1 then join Basmalah to Surah 2, or (3) join all three continuously. Joining Surah 1 + Basmalah and pausing before Surah 2 is prohibited.',
      },
      {
        primaryEn: 'Between Al-Anfal (8:75) and At-Tawbah (9:1): no Basmalah—choose among 3 valid ways: (1) Waqf (full pause with breath), (2) Sakt (brief pause without breath), or (3) Wasl (continuous joining with Iqlab).',
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Anfal 8:75 → At-Tawbah 9:1',
        hafsAr: 'إِنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ ۝ بَرَاءَةٌ',
        qaloonPrimaryAr: 'عَلِيمٌ (وقف) بَرَاءَةٌ',
        qaloonSecondaryAr: 'عَلِيمٌ (سكت / وصل) بَرَاءَةٌ',
        ruleSummaryEn: 'No Basmalah between Al-Anfal and Bara\'ah: Waqf, Sakt, or Wasl (identical to Hafs).',
      },
    ],
  },
  {
    id: 'ch-02-mim-al-jam',
    order: 2,
    title: 'Mim al-Jam\' (Plural Masculine Mim)',
    titleAr: 'ميم الجمع',
    subtitle: 'One of Qaloon\'s most famous signature features—Sukun primary, Silah secondary.',
    baytRefs: 'Shatibiyyah v. 111',
    overview: {
      primaryEn:
        'When a plural masculine mim (ميم الجمع, e.g., عَلَيْهِمْ، لَهُمْ، كُنتُمْ) precedes a vowelled letter, Qaloon\'s foremost recitation (al-muqaddam) is pure Sukun exactly like Hafs.',
      secondaryBracketEn: 'secondary Shatibiyyah face: Silah — dammah on the mim joined to a 2-count waw (عَلَيْهِمُۥ)',
      footnoteIds: ['fn-mim-jam-ghunnah'],
    },
    rules: [
      {
        primaryEn: 'Before a vowelled non-hamzah letter: recite with Sukun (عَلَيْهِمْ غَيْرِ) as primary.',
        secondaryBracketEn: 'or: Silah of 2 counts (عَلَيْهِمُۥ غَيْرِ); note that Silah removes Idgham/Ikhfa\' Shafawi ghunnah before م or ب',
        footnoteIds: ['fn-mim-jam-ghunnah'],
      },
      {
        primaryEn: 'Before a hamzat qat\' (e.g., عَلَيْهِمْ ءَأَنذَرْتَهُمْ): recite with Sukun as primary.',
        secondaryBracketEn: 'or: Silah treated as Madd Munfasil — 2 counts (on Qasr) or 4 counts (on Tawassut), matching your Munfasil length',
      },
      {
        primaryEn: 'Before a sakin letter (e.g., عَلَيْكُمُ الصِّيَامُ / عَلَيْهِمُ الْبَابَ): always dammah without Silah to prevent two consecutive sakins.',
      },
      {
        primaryEn: 'On Waqf (stopping): always pure Sukun—Silah never occurs at a pause.',
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Fatihah 1:7',
        hafsAr: 'عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        qaloonPrimaryAr: 'عَلَيْهِمْ غَيْرِ ... عَلَيْهِمْ وَلَا',
        qaloonSecondaryAr: 'عَلَيْهِمُۥ غَيْرِ ... عَلَيْهِمُۥ وَلَا',
        ruleSummaryEn: 'Primary: Sukun (like Hafs).',
        secondaryBracketEn: 'or: 2-count waw Silah in continuous recitation',
      },
      {
        ayahRef: 'Al-Baqarah 2:6',
        hafsAr: 'سَوَاءٌ عَلَيْهِمْ ءَأَنذَرْتَهُمْ أَمْ لَمْ تُنذِرْهُمْ لَا',
        qaloonPrimaryAr: 'عَلَيْهِمْ ءَٰا۬نذَرْتَهُمْ أَمْ لَمْ تُنذِرْهُمْ لَا',
        qaloonSecondaryAr: 'عَلَيْهِمُۥٓ ءَٰا۬نذَرْتَهُمُۥٓ أَمْ ... تُنذِرْهُمُۥ لَا',
        ruleSummaryEn: 'Primary: Sukun on all three mims.',
        secondaryBracketEn: 'or: Silah (2 or 4 counts before hamzah; 2 counts before lam)',
      },
    ],
  },
  {
    id: 'ch-03-madd-ana',
    order: 3,
    title: 'Madd, Qasr & the Word أَنَا (Ana)',
    titleAr: 'المد والقصر ولفظ ﴿أَنَاْ﴾ وصلاً',
    subtitle: 'Qaloon\'s rhythmic architecture: 4 on Muttasil, 2 [or 4] on Munfasil, and affirming أَنَا before hamzah.',
    baytRefs: 'Shatibiyyah vv. 168–180',
    overview: {
      primaryEn:
        'In Tariq al-Shatibiyyah, Qaloon reads Madd Muttasil with strict Tawassut (4 counts), Madd Munfasil with Qasr (2 counts) as foremost, Madd Badal with Qasr (2 counts), and Madd Lazim with Ishba\' (6 counts).',
      secondaryBracketEn: 'secondary Shatibiyyah face on Munfasil: Tawassut (4 counts)',
      footnoteIds: ['fn-munfasil-priority'],
    },
    rules: [
      {
        primaryEn: 'Madd Muttasil (السَّمَاءِ، أُولَٰئِكَ): strictly 4 counts (Tawassut) in al-Shatibiyyah.',
      },
      {
        primaryEn: 'Madd Munfasil (بِمَا أُنزِلَ، قُوا أَنفُسَكُمْ): Qasr (2 counts) is foremost and most widely recited.',
        secondaryBracketEn: 'or: Tawassut (4 counts)',
        footnoteIds: ['fn-munfasil-priority'],
      },
      {
        primaryEn: 'Madd Badal (ءَامَنَ، أُوتُوا، إِيمَانًا): strictly Qasr (2 counts). Madd Lin: Qasr in wasl; 2/4/6 on waqf.',
      },
      {
        primaryEn: 'The letter \'Ayn (عٓ) in كٓهيعٓصٓ [19:1] and عٓسٓقٓ [42:2]: Ishba\' (6 counts) is foremost.',
        secondaryBracketEn: 'or: Tawassut (4 counts)',
      },
      {
        primaryEn: 'The word أَنَا before open (أَ) or dammah (أُ) hamzat qat\' (e.g., وَأَنَا أَوَّلُ [6:163], أَنَا أُحْيِۦ [2:258]): affirm the alif in wasl as Madd Munfasil (2 counts primary).',
        secondaryBracketEn: 'or: Tawassut (4 counts)',
      },
      {
        primaryEn: 'The word أَنَا before kasrah (إِ) hamzat qat\' (e.g., إِنْ أَنَا إِلَّا [7:188]): affirm the alif in wasl as Madd Munfasil (2 counts primary).',
        secondaryBracketEn: 'or: Tawassut (4 counts), OR drop the alif like Hafs',
        footnoteIds: ['fn-ana-kasrah'],
      },
      {
        primaryEn: 'Before any non-hamzah letter (أَنَا عَابِدٌ): drop the alif in wasl like Hafs. On waqf, affirm unanimously.',
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Baqarah 2:4',
        hafsAr: 'بِمَآ أُنزِلَ إِلَيْكَ',
        qaloonPrimaryAr: 'بِمَا أُنزِلَ (٢ حركات)',
        qaloonSecondaryAr: 'بِمَآ أُنزِلَ (٤ حركات)',
        ruleSummaryEn: 'Primary: Qasr (2 counts) on Madd Munfasil.',
        secondaryBracketEn: 'or: Tawassut (4 counts)',
      },
      {
        ayahRef: 'Al-Baqarah 2:258',
        hafsAr: 'قَالَ أَنَا۠ أُحْيِۦ وَأُمِيتُ',
        qaloonPrimaryAr: 'قَالَ أَنَا أُحْيِۦ (قصر ٢)',
        qaloonSecondaryAr: 'قَالَ أَنَآ أُحْيِۦ (توسط ٤)',
        ruleSummaryEn: 'Affirms the alif of أَنَا before dammah hamzah (2 counts primary).',
        secondaryBracketEn: 'or: 4 counts (Tawassut)',
      },
      {
        ayahRef: 'Al-A\'raf 7:188',
        hafsAr: 'إِنْ أَنَا۠ إِلَّا نَذِيرٌ',
        qaloonPrimaryAr: 'إِنْ أَنَا إِلَّا (إثبات بالقصر)',
        qaloonSecondaryAr: 'إِنْ أَنَآ إِلَّا (توسط) / إِنْ أَنَا۠ إِلَّا (حذف)',
        ruleSummaryEn: 'Primary: affirm alif with Qasr (2 counts).',
        secondaryBracketEn: 'or: affirm with Tawassut (4), or drop alif like Hafs',
        footnoteIds: ['fn-ana-kasrah'],
      },
    ],
  },
  {
    id: 'ch-04-ha-kinayah',
    order: 4,
    title: 'Ha\' al-Kinayah (Singular Masculine Pronoun)',
    titleAr: 'هاء الكناية (هاء الضمير)',
    subtitle: 'Where Qaloon shortens the pronoun ha\' without Silah, including kasrah on qaf in وَيَتَّقِهِ.',
    baytRefs: 'Shatibiyyah vv. 158–167',
    overview: {
      primaryEn:
        'Like Hafs, Qaloon lengthens ha\' al-kinayah (Silah) only when it falls between two vowelled letters, and shortens it (Qasr) when preceded or followed by a sakin—hence he reads وَيَخْلُدْ فِيهِ مُهَانًا [25:69] WITHOUT Silah (unlike Hafs). He also reads specific verbs with Qasr (kasrah without Silah) and uses kasrah in أَنسَانِيهِ [18:63] and عَلَيْهِ اللَّهَ [48:10].',
      footnoteIds: ['fn-yati-khulf'],
    },
    rules: [
      {
        primaryEn: 'Eight word-groups read with kasrah on ha\' WITHOUT Silah (Qasr): يُؤَدِّهِ [3:75 x2], نُؤْتِهِ [3:145 x2; 42:20], نُوَلِّهِ & وَنُصْلِهِ [4:115], أَرْجِهِ [7:111; 26:36], فَأَلْقِهِ [27:28], وَيَتَّقِهِ [24:52 — with kasrah on BOTH qaf and ha\'], and فِيهِ مُهَانًا [25:69].',
      },
      {
        primaryEn: 'One verb with two faces: وَمَن يَأْتِهِ مُؤْمِنًا [20:75] — Qasr (kasrah without Silah) is primary.',
        secondaryBracketEn: 'or: Silah (يَأْتِهِۦ, 2-count lengthening)',
        footnoteIds: ['fn-yati-khulf'],
      },
      {
        primaryEn: 'Two places with kasrah on ha\' (disagreeing with Hafs\'s dammah): وَمَا أَنسَانِيهِ [18:63] and عَلَيْهِ اللَّهَ [48:10]. In يَرْضَهُ لَكُمْ [39:7], Qaloon agrees with Hafs (dammah without Silah).',
      },
    ],
    examples: [
      {
        ayahRef: 'Aal \'Imran 3:75',
        hafsAr: 'يُؤَدِّهِۦٓ إِلَيْكَ',
        qaloonPrimaryAr: 'يُؤَدِّهِ إِلَيْكَ',
        ruleSummaryEn: 'Kasrah on ha\' without Silah (Qasr).',
      },
      {
        ayahRef: 'An-Nur 24:52',
        hafsAr: 'وَيَتَّقْهِ فَأُولَٰئِكَ',
        qaloonPrimaryAr: 'وَيَتَّقِهِ فَأُولَٰئِكَ',
        ruleSummaryEn: 'Kasrah on BOTH the qaf and the ha\', with no Silah.',
      },
      {
        ayahRef: 'Ta-Ha 20:75',
        hafsAr: 'وَمَن يَأْتِهِۦ مُؤْمِنًا',
        qaloonPrimaryAr: 'وَمَن يَأْتِهِ مُؤْمِنًا',
        qaloonSecondaryAr: 'وَمَن يَأْتِهِۦ مُؤْمِنًا',
        ruleSummaryEn: 'Primary: Qasr without Silah.',
        secondaryBracketEn: 'or: Silah (يَأْتِهِۦ)',
        footnoteIds: ['fn-yati-khulf'],
      },
      {
        ayahRef: 'Al-Furqan 25:69',
        hafsAr: 'وَيَخْلُدْ فِيهِۦ مُهَانًا',
        qaloonPrimaryAr: 'وَيَخْلُدْ فِيهِ مُهَانًا',
        ruleSummaryEn: 'No Silah (follows the standard rule since preceded by sakin ya\').',
      },
    ],
  },
  {
    id: 'ch-05-hamzatayn-one',
    order: 5,
    title: 'Two Hamzahs in One Word & Repeated Interrogation',
    titleAr: 'الهمزتان من كلمة والاستفهام المكرر',
    subtitle: 'Qaloon\'s hallmark Idkhal + Tasheel, its 4 exceptions, and the 11 repeated-question verses.',
    baytRefs: 'Shatibiyyah vv. 181–198',
    overview: {
      primaryEn:
        'Whenever two consecutive hamzat qat\' meet inside one word (open+open, open+kasrah, or open+dammah), Qaloon inserts a 2-count alif between them (Idkhal) and softens (Tasheel) the second hamzah toward its vowel\'s homorganic letter.',
      footnoteIds: ['fn-ashhidu-khulf', 'fn-aimmah-taysir'],
    },
    rules: [
      {
        primaryEn: 'Open + Open (ءَأَنذَرْتَهُمْ): Idkhal + Tasheel of 2nd hamzah toward alif (ءَٰا۬نذَرْتَهُمْ).',
      },
      {
        primaryEn: 'Open + Kasrah (أَءِذَا): Idkhal + Tasheel of 2nd hamzah toward ya\' (أَٰٮ۪ذَا).',
      },
      {
        primaryEn: 'Open + Dammah (أَؤُنَبِّئُكُم [3:15], أَءُنزِلَ [38:8], أَءُلْقِيَ [54:25]): Idkhal + Tasheel of 2nd hamzah toward waw (أَٰو۬نَبِّئُكُم).',
      },
      {
        primaryEn: 'Exceptions — Tasheel WITHOUT Idkhal: (1) أَئِمَّةً (all 5 places), (2) ءَاٰ۬مَنتُمْ (7:123, 20:71, 26:49 — Qaloon adds interrogative hamzah), and (3) ءَاٰ۬لِهَتُنَا [43:58].',
        footnoteIds: ['fn-aimmah-taysir'],
      },
      {
        primaryEn: 'Special Khulf — أَشَهِدُوا [43:19]: Qaloon reads with two hamzahs + sakin shin (أَٰو۬شْهِدُوا — Idkhal + Tasheel primary).',
        secondaryBracketEn: 'or: Tasheel without Idkhal (أَو۬شْهِدُوا)',
        footnoteIds: ['fn-ashhidu-khulf'],
      },
      {
        primaryEn: 'Repeated Interrogation (11 places in the Quran): In 9 places (13:5; 17:49, 98; 23:82; 32:10; 37:16, 53; 56:47; 79:10–11), Qaloon reads INTERROGATIVE on the 1st (with Idkhal+Tasheel) and STATEMENT (ikhbar) on the 2nd. In 2 places (An-Naml 27:67 & Al-\'Ankabut 29:28–29), he REVERSES: statement on the 1st, interrogative on the 2nd.',
      },
      {
        primaryEn: 'Hamzat al-wasl after interrogative hamzah (ءَالذَّكَرَيْنِ [6:143–144], ءَاللَّهُ [10:59; 27:59], ءَالْـَٔانَ [10:51, 91]): 6-count Ibdal is primary.',
        secondaryBracketEn: 'or: Tasheel without Idkhal (and 2-count Ibdal in ءَالْـَٔانَ due to Naql)',
        footnoteIds: ['fn-alan-faces'],
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Baqarah 2:6',
        hafsAr: 'ءَأَنذَرْتَهُمْ',
        qaloonPrimaryAr: 'ءَٰا۬نذَرْتَهُمْ',
        ruleSummaryEn: '2-count Idkhal alif + Tasheel of 2nd hamzah toward alif.',
      },
      {
        ayahRef: 'Az-Zukhruf 43:19',
        hafsAr: 'أَشَهِدُوا خَلْقَهُمْ',
        qaloonPrimaryAr: 'أَٰو۬شْهِدُوا خَلْقَهُمْ',
        qaloonSecondaryAr: 'أَو۬شْهِدُوا خَلْقَهُمْ',
        ruleSummaryEn: 'Two hamzahs + sakin shin; primary: Idkhal + Tasheel.',
        secondaryBracketEn: 'or: Tasheel without Idkhal',
        footnoteIds: ['fn-ashhidu-khulf'],
      },
      {
        ayahRef: 'Ar-Ra\'d 13:5 vs. An-Naml 27:67',
        hafsAr: 'أَءِذَا ... أَءِنَّا',
        qaloonPrimaryAr: 'أَٰٮ۪ذَا ... إِنَّا (الرعد) | إِذَا ... أَٰٮ۪نَّا (النمل)',
        ruleSummaryEn: '9 places: Question → Statement; 2 places (Naml 67 & \'Ankabut 28–29): Statement → Question.',
      },
    ],
  },
  {
    id: 'ch-06-hamzatayn-two',
    order: 6,
    title: 'Two Hamzahs Across Two Words',
    titleAr: 'الهمزتان من كلمتين',
    subtitle: 'Same vowel changes the FIRST hamzah; differing vowels change the SECOND hamzah.',
    baytRefs: 'Shatibiyyah vv. 199–214',
    overview: {
      primaryEn:
        'When two hamzat qat\' meet across a word boundary in continuous recitation (wasl): if they share the same vowel, Qaloon modifies the FIRST hamzah (dropping open, softening kasrah/dammah); if their vowels differ, he keeps the first realized and modifies the SECOND.',
      footnoteIds: ['fn-dropped-hamzah-madd', 'fn-bissu-illa'],
    },
    rules: [
      {
        primaryEn: 'Same Vowel — Both Open (جَاءَ أَمْرُنَا): drop the 1st hamzah (جَا أَمْرُنَا). Madd before dropped hamzah: Qasr (2 counts) primary.',
        secondaryBracketEn: 'or: Tawassut (4 counts)',
        footnoteIds: ['fn-dropped-hamzah-madd'],
      },
      {
        primaryEn: 'Same Vowel — Both Kasrah (هَٰؤُلَاءِ إِن) or Both Dammah (أَوْلِيَاءُ أُولَٰئِكَ [46:32 — unique]): soften (Tasheel) the 1st hamzah. Madd before softened hamzah: Tawassut (4 counts) primary.',
        secondaryBracketEn: 'or: Qasr (2 counts)',
        footnoteIds: ['fn-dropped-hamzah-madd'],
      },
      {
        primaryEn: 'Special Case — بِالسُّوءِ إِلَّا [12:53]: primary is Ibdal of 1st hamzah to waw + Idgham (بِالسُّوِّ إِلَّا, no madd).',
        secondaryBracketEn: 'or: Tasheel of 1st hamzah with Tawassut (4) [or Qasr (2)]',
        footnoteIds: ['fn-bissu-illa'],
      },
      {
        primaryEn: 'Special Case — لِلنَّبِيِّ إِنْ [33:50] & النَّبِيِّ إِلَّا [33:53]: Ibdal + Idgham in wasl (reads like Hafs; restores hamzah on waqf).',
        footnoteIds: ['fn-nabi-two-exceptions'],
      },
      {
        primaryEn: 'Different Vowels — 1st Open + 2nd Kasrah (تَفِيءَ إِلَىٰ) or Dammah (جَاءَ أُمَّةً [23:44]): soften (Tasheel) the 2nd hamzah.',
      },
      {
        primaryEn: 'Different Vowels — 2nd Open after Dammah (السُّفَهَاءُ أَلَا): substitute 2nd hamzah to open waw (وَلَا). After Kasrah (السَّمَاءِ أَوِ): substitute 2nd to open ya\' (يَوِ).',
      },
      {
        primaryEn: 'Different Vowels — 1st Dammah + 2nd Kasrah (يَشَاءُ إِلَىٰ): substitute 2nd hamzah to kasrah waw (وِلَىٰ) primary.',
        secondaryBracketEn: 'or: Tasheel of 2nd hamzah toward ya\'',
      },
    ],
    examples: [
      {
        ayahRef: 'Hud 11:40',
        hafsAr: 'جَاءَ أَمْرُنَا',
        qaloonPrimaryAr: 'جَا أَمْرُنَا (قصر ٢)',
        qaloonSecondaryAr: 'جَآ أَمْرُنَا (توسط ٤)',
        ruleSummaryEn: 'Drop 1st open hamzah; Qasr (2 counts) primary.',
        secondaryBracketEn: 'or: Tawassut (4 counts)',
        footnoteIds: ['fn-dropped-hamzah-madd'],
      },
      {
        ayahRef: 'Yusuf 12:53',
        hafsAr: 'بِالسُّوءِ إِلَّا',
        qaloonPrimaryAr: 'بِالسُّوِّ إِلَّا',
        qaloonSecondaryAr: 'بِالسُّوٓٮ۪ إِلَّا',
        ruleSummaryEn: 'Primary: Ibdal to waw + Idgham (no madd).',
        secondaryBracketEn: 'or: Tasheel of 1st hamzah with 4 [or 2] counts',
        footnoteIds: ['fn-bissu-illa'],
      },
      {
        ayahRef: 'Al-Baqarah 2:142',
        hafsAr: 'يَشَاءُ إِلَىٰ',
        qaloonPrimaryAr: 'يَشَاءُ وِلَىٰ',
        qaloonSecondaryAr: 'يَشَاءُ ٮ۪لَىٰ',
        ruleSummaryEn: 'Primary: Ibdal of 2nd hamzah to kasrah waw.',
        secondaryBracketEn: 'or: Tasheel of 2nd hamzah toward ya\'',
      },
    ],
  },
  {
    id: 'ch-07-hamz-mufrad',
    order: 7,
    title: 'Single Hamzah (Al-Hamz al-Mufrad)',
    titleAr: 'الهمز المفرد (الإبدال والحذف والهمز والتسهيل)',
    subtitle: 'Words where Qaloon substitutes, drops, adds, or softens a single hamzah compared to Hafs.',
    baytRefs: 'Shatibiyyah vv. 215–228, 460, 473, 553, 1114',
    overview: {
      primaryEn:
        'Generally Qaloon realizes single hamzahs like Hafs, EXCEPT in a well-defined set of Quranic words where he substitutes, deletes, softens, or—famously in النَّبِيءُ, هُزُؤًا, كُفُؤًا, زَكَرِيَّاءُ, مِيكَائِلَ, and الْبَرِيئَةِ—ADDS a realized hamzah.',
      footnoteIds: ['fn-nabi-two-exceptions'],
    },
    rules: [
      {
        primaryEn: 'Substitution (Ibdal): to alif in يَاجُوجَ وَمَاجُوجَ [18:94; 21:96], مِنسَاتَهُ [34:14], سَالَ [70:1]; to waw in مُوصَدَةٌ [90:20; 104:8]; to ya\' + Idgham in وَرِيًّا [19:74]. In لِأَهَبَ [19:19]: realized hamzah primary.',
        secondaryBracketEn: 'in لِأَهَبَ [19:19]: or open ya\' (لِيَهَبَ)',
      },
      {
        primaryEn: 'Deletion (Hadhf): الصَّابِينَ [2:62; 22:17], الصَّابُونَ [5:69], يُضَاهُونَ [9:30], مُرْجَوْنَ [9:106], تُرْجِي [33:51], دَكًّا [18:98], شِرْكًا [7:190], اللَّائِ (drops ya\' wasl & waqf: 33:4, 58:2, 65:4 x2), لَيْكَةَ [26:176; 38:13].',
      },
      {
        primaryEn: 'Adding Hamzah: النَّبِيءُ and all its forms (except 33:50 & 33:53 in wasl), النُّبُوءَةَ, الْبَرِيئَةِ [98:6–7], هُزُؤًا (everywhere), كُفُؤًا [112:4], مِيكَائِلَ [2:98], وَأَوْصَىٰ [2:132], and زَكَرِيَّاءُ (everywhere).',
        footnoteIds: ['fn-nabi-two-exceptions'],
      },
      {
        primaryEn: 'Softening (Tasheel): هَٰا۬نتُمْ (4 places: 3:66, 3:119, 4:109, 47:38 — Qasr primary) and أَرَءَيْتَ and all its forms everywhere (Tasheel of 2nd hamzah only).',
        secondaryBracketEn: 'in هَٰا۬نتُمْ: or Tawassut (4 counts) when reciting Munfasil with Tawassut',
        footnoteIds: ['fn-haantum-tahrir'],
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Baqarah 2:61 / 2:98',
        hafsAr: 'النَّبِيِّـۧنَ / مِيكَىٰلَ',
        qaloonPrimaryAr: 'النَّبِيٓـِٔينَ / مِيكَـٰٓئِلَ',
        ruleSummaryEn: 'Adds realized hamzah, creating a 4-count Madd Muttasil.',
      },
      {
        ayahRef: 'Al-Ikhlas 112:4 / Al-Baqarah 2:67',
        hafsAr: 'كُفُوًا / هُزُوًا',
        qaloonPrimaryAr: 'كُفُؤًا / هُزُؤًا',
        ruleSummaryEn: 'Substitutes waw with a realized open tanwin hamzah.',
      },
      {
        ayahRef: 'Maryam 19:19',
        hafsAr: 'لِأَهَبَ لَكِ',
        qaloonPrimaryAr: 'لِأَهَبَ لَكِ',
        qaloonSecondaryAr: 'لِيَهَبَ لَكِ',
        ruleSummaryEn: 'Primary: realized hamzah like Hafs.',
        secondaryBracketEn: 'or: open ya\' (لِيَهَبَ)',
      },
    ],
  },
  {
    id: 'ch-08-naql',
    order: 8,
    title: 'Naql (Vowel Transfer) — Only Three Words',
    titleAr: 'النقل (رِدًا، ءَالْـَٔانَ، عَادًا الْأُولَىٰ)',
    subtitle: 'Unlike Warsh\'s universal Naql, Qaloon applies Naql strictly in three Quranic words.',
    baytRefs: 'Shatibiyyah vv. 229–238',
    overview: {
      primaryEn:
        'Qaloon performs Naql (moving a hamzah\'s vowel onto the preceding sakin consonant) in strictly three words (four total occurrences): رِدًا [28:34], ءَالْـَٔانَ [10:51, 91], and عَادًا الْأُولَىٰ [53:50].',
      footnoteIds: ['fn-alan-faces', 'fn-adan-alula'],
    },
    rules: [
      {
        primaryEn: 'رِدْءًا [Al-Qasas 28:34]: transfers fathatan to dal and drops hamzah → رِدًا (on waqf: رِدَا).',
      },
      {
        primaryEn: 'ءَالْـَٔانَ [Yunus 10:51, 91]: transfers fathah to lam and drops hamzah → 3 faces in wasl: 6-count Ibdal (ءَآلَـٰنَ, primary).',
        secondaryBracketEn: 'or: 2-count Ibdal (ءَالَـٰنَ), or Tasheel (ءَا۬لَـٰنَ); on waqf, multiplied by 3 \'Arid lengths = 9 faces',
        footnoteIds: ['fn-alan-faces'],
      },
      {
        primaryEn: 'عَادًا الْأُولَىٰ [An-Najm 53:50]: in wasl, transfers dammah to lam, assimilates tanwin of عَادًا into lam, and replaces the waw with a sakin hamzah → عَادًا لُّؤْلَىٰ. On starting (ibtida\'): الْأُولَىٰ (original form like Hafs) is primary.',
        secondaryBracketEn: 'or on ibtida\': الُؤْلَىٰ / لُؤْلَىٰ',
        footnoteIds: ['fn-adan-alula'],
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Qasas 28:34',
        hafsAr: 'رِدْءًا يُصَدِّقُنِي',
        qaloonPrimaryAr: 'رِدًا يُصَدِّقُنِي',
        ruleSummaryEn: 'Transfers tanwin to dal and drops the hamzah.',
      },
      {
        ayahRef: 'An-Najm 53:50',
        hafsAr: 'عَادًا الْأُولَىٰ',
        qaloonPrimaryAr: 'عَادٗا ٱلُّاؤْلَىٰ (وصلاً) | ٱلْأُولَىٰ (ابتداءً)',
        qaloonSecondaryAr: 'ٱلُؤْلَىٰ / لُؤْلَىٰ (ابتداءً)',
        ruleSummaryEn: 'Wasl: Naql + Idgham + sakin hamzah. Ibtida\': original form primary.',
        secondaryBracketEn: 'or on ibtida\': الُؤْلَىٰ or لُؤْلَىٰ',
        footnoteIds: ['fn-adan-alula'],
      },
    ],
  },
  {
    id: 'ch-09-idgham-sakt',
    order: 9,
    title: 'Idgham (Assimilation) & Sakt (Breathless Pause)',
    titleAr: 'الإدغام والسكت والإدراج',
    subtitle: 'Complete merging in اتَّخَذْتُ and وَيُعَذِّب مَّن, two khulf merges, and removing Hafs\'s four sakts.',
    baytRefs: 'Shatibiyyah vv. 283–285, 830–831',
    overview: {
      primaryEn:
        'Qaloon agrees with Hafs in Idgham Kabir (مَا مَكَّنِّي [18:95] and تَأْمَنَّا [12:11] with Ishmam/Rawm) and Nun Sakinah (complete Idgham without ghunnah in ل and ر), adds specific Saghir merges, and drops Hafs\'s four obligatory sakts.',
    },
    rules: [
      {
        primaryEn: 'Obligatory Saghir Idgham (differing from Hafs): (1) ذ into ت in اتَّخَذتُّ / أَخَذتُّم and all derivations everywhere; (2) ب into م with jazm in وَيُعَذِّب مَّن يَشَاءُ [Al-Baqarah 2:284] (Idgham only in al-Shatibiyyah).',
      },
      {
        primaryEn: 'Two Khulf Merges: يَلْهَث ذَّٰلِكَ [7:176] and ارْكَب مَّعَنَا [11:42] — complete Idgham is primary.',
        secondaryBracketEn: 'or: Izhar (clear unmerged pronunciation)',
      },
      {
        primaryEn: 'Hafs\'s 4 Obligatory Sakts Removed: Qaloon reads with continuous Idraj/Ikhfa\'/Idgham (NO Sakt) in عِوَجًا قَيِّمًا [18:1–2], مَرْقَدِنَا هَٰذَا [36:52], مَن رَّاقٍ [75:27], and بَل رَّانَ [83:14]. Also Izhar in يسٓ وَالْقُرْءَانِ [36:1] and نٓ وَالْقَلَمِ [68:1].',
      },
      {
        primaryEn: 'Permissible Sakt in مَالِيَهْۜ هَلَكَ [Al-Haqqah 69:28–29]: Sakt with Izhar is primary.',
        secondaryBracketEn: 'or: Idgham of the two ha\'s (مَالِيَه هَّلَكَ)',
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Baqarah 2:284',
        hafsAr: 'وَيُعَذِّبُ مَن يَشَاءُ',
        qaloonPrimaryAr: 'وَيُعَذِّب مَّن يَشَاءُ',
        ruleSummaryEn: 'Jazm on ba\' with obligatory Idgham into mim in al-Shatibiyyah.',
      },
      {
        ayahRef: 'Hud 11:42 / Al-A\'raf 7:176',
        hafsAr: 'ارْكَب مَّعَنَا / يَلْهَث ذَّٰلِكَ',
        qaloonPrimaryAr: 'ارْكَب مَّعَنَا / يَلْهَث ذَّٰلِكَ (إدغام)',
        qaloonSecondaryAr: 'ارْكَبْ مَعَنَا / يَلْهَثْ ذَٰلِكَ (إظهار)',
        ruleSummaryEn: 'Primary: complete Idgham.',
        secondaryBracketEn: 'or: Izhar',
      },
    ],
  },
  {
    id: 'ch-10-imalah-raat',
    order: 10,
    title: 'Imalah, Taqlil, Ra\'at, Lamat & Takbir',
    titleAr: 'الفتح والإمالة والراءات واللامات والتكبير',
    subtitle: 'Pure Fath across the entire Quran except one Imalah (هارٍ) and one optional Taqlil (التَّوْرَاةَ).',
    baytRefs: 'Shatibiyyah vv. 289–369, 757',
    overview: {
      primaryEn:
        'Qaloon recites with pure Fath throughout the entire Quran except two words: obligatory Major Imalah in ه۪ارٍ [9:109] and optional Taqlil in التَّوْرَاةَ (Fath primary). He has no Takbir between surahs in al-Shatibiyyah.',
      footnoteIds: ['fn-har-imalah', 'fn-kehyaas-taysir', 'fn-tawrah-tahrir'],
    },
    rules: [
      {
        primaryEn: 'Major Imalah (الإمالة الكبرى): strictly ONE word in the Quran — ه۪ارٍ [At-Tawbah 9:109] (with light ra\' on waqf).',
        footnoteIds: ['fn-har-imalah'],
      },
      {
        primaryEn: 'Taqlil (الإمالة الصغرى): التَّوْرَاةَ wherever it occurs — pure Fath (like Hafs) is primary.',
        secondaryBracketEn: 'or: Taqlil of the ra\' & alif (التَّوْر۪ىٰةَ, with light ra\'); subject to 5-face Tahrir when combined with Munfasil + Mim al-Jam\'',
        footnoteIds: ['fn-tawrah-tahrir'],
      },
      {
        primaryEn: 'كٓهيعٓصٓ [Maryam 19:1]: pure Fath on ha\' and ya\' (primary per Damrah & Siddiq via al-Taysir).',
        footnoteIds: ['fn-kehyaas-taysir'],
      },
      {
        primaryEn: 'مُجْرَىٰهَا [Hud 11:41]: dammah on mim and pure Fath on ra\' (unlike Hafs\'s imalah). Ra\'at, Lamat, Waqf on Marsum al-Khatt, and Rawm/Ishmam match Hafs\'s general rules.',
      },
    ],
    examples: [
      {
        ayahRef: 'At-Tawbah 9:109',
        hafsAr: 'شَفَا جُرُفٍ هَارٍ',
        qaloonPrimaryAr: 'شَفَا جُرُفٍ ه۪ارٍ',
        ruleSummaryEn: 'Qaloon\'s sole Major Imalah in the Quran.',
        footnoteIds: ['fn-har-imalah'],
      },
      {
        ayahRef: 'Aal \'Imran 3:3 (and all occurrences)',
        hafsAr: 'وَأَنزَلَ التَّوْرَاةَ',
        qaloonPrimaryAr: 'التَّوْرَىٰةَ (فتح)',
        qaloonSecondaryAr: 'التَّوْر۪ىٰةَ (تقليل)',
        ruleSummaryEn: 'Primary: pure Fath.',
        secondaryBracketEn: 'or: Taqlil',
        footnoteIds: ['fn-tawrah-tahrir'],
      },
    ],
  },
  {
    id: 'ch-11-iltiqa-sakinayn',
    order: 11,
    title: 'Iltiqa\' al-Sakinayn (Meeting of Two Sakins)',
    titleAr: 'تحريك الساكن الأول قبل همزة الوصل المضمومة',
    subtitle: 'Why Qaloon uses dammah where Hafs uses kasrah before dammah-initial verbs.',
    baytRefs: 'Shatibiyyah vv. 495–496',
    overview: {
      primaryEn:
        'When a sakin consonant or tanwin meets a following word beginning with a hamzat al-wasl whose third letter carries a PERMANENT (inherent) dammah, Qaloon resolves the clash by giving the first sakin a DAMMAH (whereas Hafs uses kasrah).',
    },
    rules: [
      {
        primaryEn: 'Two mandatory conditions: (1) the second word starts with a hamzat al-wasl pronounced with dammah upon starting, AND (2) the third letter of that word has an original, permanent dammah.',
      },
      {
        primaryEn: 'If the hamzat al-wasl starts with fathah or kasrah (e.g., أَنِ امْشُوا [38:6], عَلَقٍ اقْرَأْ [96:2–3]), Qaloon uses kasrah exactly like Hafs.',
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Baqarah 2:173 / Al-Isra\' 17:56',
        hafsAr: 'فَمَنِ اضْطُرَّ / قُلِ ادْعُوا',
        qaloonPrimaryAr: 'فَمَنُ اضْطُرَّ / قُلُ ادْعُوا',
        ruleSummaryEn: 'Dammah on nun/lam before dammah-initial hamzat al-wasl.',
      },
      {
        ayahRef: 'Yusuf 12:31 / Al-Isra\' 17:20–21',
        hafsAr: 'وَقَالَتِ اخْرُجْ / مَحْظُورًا انظُرْ',
        qaloonPrimaryAr: 'وَقَالَتُ اخْرُجْ / مَحْظُورَنُ انظُرْ',
        ruleSummaryEn: 'Dammah on ta\' and on tanwin\'s nun in continuous recitation.',
      },
    ],
  },
  {
    id: 'ch-12-yaat-idafah',
    order: 12,
    title: 'Ya\'at al-Idafah (First-Person Possessive Ya\')',
    titleAr: 'ياءات الإضافة',
    subtitle: 'Complete 6-category map: Qaloon opens almost every Ya\' before hamzah, with exact exception lists.',
    baytRefs: 'Shatibiyyah vv. 388–420',
    overview: {
      primaryEn:
        'Qaloon opens (fathah) the first-person ya\' before ALL three hamzat qat\' vowels (أَ، إِ، أُ) and before hamzat al-wasl, and puts sukun before non-hamzah letters—with exact, countable exceptions in each category.',
      footnoteIds: ['fn-rabbi-inna-khulf'],
    },
    rules: [
      {
        primaryEn: '1. Before open hamzat qat\' (أَ): Fath generally (e.g., إِنِّيَ أَعْلَمُ), EXCEPT 9 places with sukun (like Hafs): فَاذْكُرُونِي أَذْكُرْكُمْ [2:152], أَرِنِي أَنظُرْ [7:143], تَفْتِنِّي أَلَا [9:49], وَتَرْحَمْنِي أَكُن [11:47], فَاتَّبِعْنِي أَهْدِكَ [19:43], أَوْزِعْنِي أَنْ [27:19; 46:15], ذَرُونِي أَقْتُلْ [40:26], ادْعُونِي أَسْتَجِبْ [40:60].',
      },
      {
        primaryEn: '2. Before kasrah hamzat qat\' (إِ): Fath generally (e.g., مِنِّيَ إِلَّا), EXCEPT 10 places with sukun (7:14; 12:33, 100; 15:36; 28:34; 38:79; 40:41, 43; 46:15; 63:10), PLUS 1 place with Khulf: رَبِّيَ إِنَّ [41:50] (Fath primary).',
        secondaryBracketEn: 'in رَبِّي إِنَّ [41:50]: or Sukun (like Hafs)',
        footnoteIds: ['fn-rabbi-inna-khulf'],
      },
      {
        primaryEn: '3. Before dammah hamzat qat\' (أُ): Fath generally (إِنِّيَ أُعِيذُهَا), EXCEPT 2 places with sukun: بِعَهْدِي أُوفِ [2:40] and ءَاتُونِي أُفْرِغْ [18:96].',
      },
      {
        primaryEn: '4. Before hamzat al-wasl with ال: Fath everywhere—notably opening عَهْدِيَ الظَّالِمِينَ [2:124] (unlike Hafs).',
      },
      {
        primaryEn: '5. Before bare hamzat al-wasl (without ال): Fath in 4 places (لِنَفْسِيَ اذْهَبْ [20:41], ذِكْرِيَ اذْهَبَا [20:42], قَوْمِيَ اتَّخَذُوا [25:30], بَعْدِيَ اسْمُهُ [61:6]); sukun in 3 places (7:144; 20:30–31; 25:27).',
      },
      {
        primaryEn: '6. Before non-hamzah letters: Sukun generally—notably reading SUKUN (differing from Hafs\'s fathah) in وَمَحْيَايْ [6:162 — 6-count Madd Lazim on alif], لِي [14:22; 20:18; 27:20; 38:23, 69; 44:21], بَيْتِي [71:28], and all 9 non-hamzah occurrences of مَعِي (7:105; 9:83; 18:67, 72, 75; 21:24; 26:62, 118; 28:34). Only 7 places take Fath (2:125; 3:20; 6:79, 162 [وَمَمَاتِيَ]; 22:26; 36:22; 109:6).',
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Baqarah 2:124 / As-Saff 61:6',
        hafsAr: 'عَهْدِي الظَّالِمِينَ / بَعْدِي اسْمُهُ',
        qaloonPrimaryAr: 'عَهْدِيَ الظَّالِمِينَ / بَعْدِيَ اسْمُهُ',
        ruleSummaryEn: 'Fathah on the ya\' before hamzat al-wasl.',
      },
      {
        ayahRef: 'Al-An\'am 6:162',
        hafsAr: 'وَمَحْيَايَ وَمَمَاتِي',
        qaloonPrimaryAr: 'وَمَحْيَآيْ وَمَمَاتِيَ',
        ruleSummaryEn: 'Sukun on وَمَحْيَايْ (6-count Madd Lazim Kalimi Mukhaffaf), Fath on وَمَمَاتِيَ.',
      },
    ],
  },
  {
    id: 'ch-13-yaat-zawaid',
    order: 13,
    title: 'Ya\'at al-Zawa\'id (Extra Unwritten Final Ya\'s)',
    titleAr: 'الياءات الزوائد',
    subtitle: '19 places affirmed in continuous recitation (wasl) and dropped on waqf, plus special rules.',
    baytRefs: 'Shatibiyyah vv. 421–444',
    overview: {
      primaryEn:
        'Extra final ya\'s omitted in the Uthmani script are affirmed by Qaloon in continuous recitation (wasl) and dropped when pausing (waqf) in 19 definite places, with paired khulf in Al-Baqarah 2:186 and waqf-retention in Az-Zukhruf 43:68.',
      footnoteIds: ['fn-dai-daan', 'fn-talaq-tanad-taysir'],
    },
    rules: [
      {
        primaryEn: '19 Places Affirmed in Wasl Only (dropped on waqf): 3:20 (اتَّبَعَنِۦ), 11:105 (يَأْتِۦ), 17:62 (أَخَّرْتَنِۦ), 17:97 & 18:17 (الْمُهْتَدِۦ), 18:24 (يَهْدِيَنِۦ), 18:39 (تَرَنِۦ أَنَا), 18:40 (يُؤْتِيَنِۦ), 18:64 (نَبْغِۦ), 18:66 (تُعَلِّمَنِۦ), 20:93 (تَتَّبِعَنِۦ), 27:36 (أَتُمِدُّونَنِۦ), 40:38 (اتَّبِعُونِۦ), 42:32 (الْجَوَارِۦ), 50:41 (الْمُنَادِۦ), 54:8 (الدَّاعِۦ), 89:4 (يَسْرِۦ), 89:15 (أَكْرَمَنِۦ), 89:16 (أَهَانَنِۦ).',
      },
      {
        primaryEn: 'Paired Khulf in Al-Baqarah 2:186 (الدَّاعِ إِذَا دَعَانِ): dropping BOTH ya\'s in wasl is primary (like Hafs).',
        secondaryBracketEn: 'or: affirming BOTH ya\'s in wasl (الدَّاعِۦ إِذَا دَعَانِۦ); always dropped on waqf',
        footnoteIds: ['fn-dai-daan'],
      },
      {
        primaryEn: 'التَّلَاقِ [40:15] & التَّنَادِ [40:32]: dropped in wasl and waqf (primary per Damrah & al-Taysir).',
        footnoteIds: ['fn-talaq-tanad-taysir'],
      },
      {
        primaryEn: 'Two Special Places: (1) فَمَا ءَاتَانِۦَ اللَّهُ [27:36]: open ya\' in wasl; on waqf, affirming ya\' is primary [or dropping like Hafs]; (2) يَاعِبَادِي لَا خَوْفٌ [43:68]: affirmed sakin in BOTH wasl and waqf.',
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Kahf 18:39 / Al-Fajr 89:4',
        hafsAr: 'إِن تَرَنِ أَنَا / إِذَا يَسْرِ',
        qaloonPrimaryAr: 'إِن تَرَنِۦ أَنَا / إِذَا يَسْرِۦ (وصلاً)',
        ruleSummaryEn: 'Affirmed in wasl (with Munfasil madd in 18:39), dropped on waqf.',
      },
      {
        ayahRef: 'Az-Zukhruf 43:68',
        hafsAr: 'يَاعِبَادِ لَا خَوْفٌ',
        qaloonPrimaryAr: 'يَاعِبَادِي لَا خَوْفٌ (وصلاً ووقفاً)',
        ruleSummaryEn: 'Unique Ya\' Za\'idah affirmed by Qaloon in BOTH wasl and waqf.',
      },
    ],
  },
  {
    id: 'ch-14-tahrirat',
    order: 14,
    title: 'Tahrirat (Coordinating Combining Rules in One Ayah)',
    titleAr: 'التحريرات الجامعة لرواية قالون من الشاطبية',
    subtitle: 'Preventing invalid mixing of paths when Mim al-Jam\', Munfasil, أَنَا, هَٰأَنتُمْ, التَّوْرَاةَ, or ءَالْـَٔانَ combine.',
    baytRefs: 'Al-Badri Tahrirat vv. 1–4',
    overview: {
      primaryEn:
        'When two or more variable rules meet in the same ayah, Qaloon\'s Tariq al-Shatibiyyah enforces precise logical pairings (Tahrirat). Test every combination interactively in the Crash Course Tahrirat Simulator.',
      footnoteIds: ['fn-tawrah-tahrir', 'fn-haantum-tahrir', 'fn-alan-faces'],
    },
    rules: [
      {
        primaryEn: 'Munfasil + Mim al-Jam\' (non-hamzah): 4 valid faces (Qasr+Sukun [muqaddam], Qasr+Silah, Tawassut+Sukun, Tawassut+Silah).',
      },
      {
        primaryEn: 'Munfasil + Mim al-Jam\' before hamzat qat\' (2:67, 2:114): 4 valid faces—Silah length MUST equal Munfasil length (Qasr→Silah 2; Tawassut→Silah 4).',
      },
      {
        primaryEn: 'أَنَا + Mim + Munfasil: 4 faces before open/dammah hamzah (60:1); 8 faces before kasrah hamzah (46:9 — each of the 4 Munfasil×Mim combos × drop alif or affirm matching Munfasil).',
      },
      {
        primaryEn: 'هَٰأَنتُمْ + Realized Munfasil + Mim (3:66): 6 valid faces (never Tawassut on changed هَٰأَنتُمْ with Qasr on realized هَٰؤُلَاءِ).',
        footnoteIds: ['fn-haantum-tahrir'],
      },
      {
        primaryEn: 'التَّوْرَاةَ + Munfasil + Mim (8 ayahs): strictly 5 valid Shatibiyyah faces (Fath+Qasr+Silah; Fath+Tawassut+Sukun; Taqlil+Qasr+Sukun; Taqlil+Tawassut+Sukun; Taqlil+Tawassut+Silah). 3 combinations are strictly forbidden.',
        footnoteIds: ['fn-tawrah-tahrir'],
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Ma\'idah 5:66 (and 7 other ayahs)',
        hafsAr: 'وَلَوْ أَنَّهُمْ أَقَامُوا التَّوْرَاةَ ... وَمَا أُنزِلَ إِلَيْهِم',
        qaloonPrimaryAr: '٥ أوجه محررة من الشاطبية فقط',
        ruleSummaryEn: '3 mathematical combinations are disallowed in al-Shatibiyyah (see Tahrirat Simulator).',
        footnoteIds: ['fn-tawrah-tahrir'],
      },
    ],
  },
  {
    id: 'ch-15-recurring-farsh',
    order: 15,
    title: 'Recurring Farsh Patterns, 34 Tafarrudat & 11 Sajdahs',
    titleAr: 'الفرش المطرد والتفردات والسجدات',
    subtitle: 'High-frequency Qaloon word patterns that recur across dozens of surahs.',
    baytRefs: 'Shatibiyyah vv. 494, 503, 681, 757',
    overview: {
      primaryEn:
        'Mastering just twelve recurring Farsh patterns resolves hundreds of differences across the Quran before you even look up Surah-specific Farsh words.',
      footnoteIds: ['fn-ikhtilas-iskan-taysir', 'fn-sajdahs-11', 'fn-madani-verse-counts'],
    },
    rules: [
      { primaryEn: 'Sukun on ha\' in وَهْوَ، فَهْوَ، لَهْوَ، وَهْيَ، فَهْيَ، لَهْيَ everywhere + ثُمَّ هْوَ [28:61 in wasl; dammah on starting].' },
      { primaryEn: 'Kasrah on ba\' in بِيُوت / الْبِيُوتَ everywhere; sukun on ta\' in خُطْوَٰتِ everywhere; sukun on kaf in أُكْلَ everywhere; sukun on dhal in أُذْن everywhere.' },
      { primaryEn: 'Kasrah on sin in present-tense يَحْسِبُ / تَحْسِبُ everywhere; kasrah on final ya\' in يَابُنَيِّ everywhere; doubled dhal in تَذَّكَّرُونَ (starting with ta\') everywhere.' },
      { primaryEn: 'Dammah on ya\' + kasrah on zay in يُحْزِنُك / لِيُحْزِنَ everywhere EXCEPT لَا يَحْزُنُهُمُ الْفَزَعُ [21:103].' },
      { primaryEn: 'Ishmam (1/3 dammah + 2/3 kasrah on sin) in سِيءَ [11:77; 29:33] and سِيئَتْ [67:27]; tanwin in ثَمُودًا [11:68; 25:38; 29:38; 53:51].' },
      {
        primaryEn: 'Ikhtilas (rapid two-thirds vowel) as primary in فَنِع۪مَّا [2:271], نِع۪مَّا [4:58], تَع۬دُّوا [4:154], يَه۬دِّي [10:35], and يَخ۬صِّمُونَ [36:49].',
        secondaryBracketEn: 'or: full Sukun (Iskan) on the vowel-shortened letter',
        footnoteIds: ['fn-ikhtilas-iskan-taysir'],
      },
      {
        primaryEn: 'Other recurring shifts: مُبَيَّنَات (fath on ya\'), سُدًّا/السُّدَّيْن (damm on sin), رُبْوَة (damm on ra\'), ضُعْف/ضُعْفًا (damm on dad in Anfal & Rum), إِسْوَة (kasr on hamzah in all 3 places), نُشُرًا (for بُشْرًا), فَاسْرِ / أَنِ اسْرِ (hamzat al-wasl).',
      },
    ],
    examples: [
      {
        ayahRef: 'Al-Baqarah 2:29 / Al-Qasas 28:61',
        hafsAr: 'وَهُوَ / ثُمَّ هُوَ',
        qaloonPrimaryAr: 'وَهْوَ / ثُمَّ هْوَ (وصلاً)',
        ruleSummaryEn: 'Sukun on the ha\' after و، ف، ل، ثُمَّ.',
      },
      {
        ayahRef: 'Al-Baqarah 2:271 / An-Nisa\' 4:154',
        hafsAr: 'فَنِعِمَّا / لَا تَعْدُوا',
        qaloonPrimaryAr: 'فَنِع۪مَّا / تَع۬دُّوا (اختلاس)',
        qaloonSecondaryAr: 'فَنِعْمَّا / تَعْدُّوا (إسكان)',
        ruleSummaryEn: 'Primary: Ikhtilas (two-thirds vowel).',
        secondaryBracketEn: 'or: full Sukun (Iskan)',
        footnoteIds: ['fn-ikhtilas-iskan-taysir'],
      },
    ],
  },
];
