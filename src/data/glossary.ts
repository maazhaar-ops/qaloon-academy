import type { GlossaryEntry } from '@/types/qaloon';

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'qiraah-riwayah-tariq',
    term: 'Qira\'ah, Riwayah & Tariq',
    arabic: 'القِراءة والرِّواية والطَّريق',
    shortDef: 'The three tiers of transmission: Imam → Rawi → Path.',
    plainEnglish:
      'A Qira\'ah is attributed to one of the Imams (Imam Nafi\'); a Riwayah is attributed to a direct transmitter from him (Imam Qaloon); a Tariq is the chain below the Rawi (Abu Nashit → Ibn Buyan → al-Shatibiyyah).',
    exampleAr: 'قراءة نافع ← رواية قالون ← طريق الشاطبية',
    exampleEn: 'Qira\'ah of Nafi\' → Riwayah of Qaloon → Tariq al-Shatibiyyah.',
    category: 'foundation',
  },
  {
    id: 'muqaddam-ada',
    term: 'Al-Muqaddam fi al-Ada\'',
    arabic: 'المُقَدَّم في الأداء',
    shortDef: 'The foremost, most widely preferred valid face when two faces exist.',
    plainEnglish:
      'When Qaloon has two authentic faces in al-Shatibiyyah (such as Qasr vs. Tawassut, or Sukun vs. Silah), scholars identify one as the foremost/preferred face (al-muqaddam) while keeping the alternate fully valid in [brackets].',
    exampleAr: 'قصر المنفصل وسكون ميم الجمع (المقدم أداءً)',
    exampleEn: 'Qasr al-Munfasil + Sukun of Mim al-Jam\' is Qaloon\'s primary baseline.',
    category: 'foundation',
  },
  {
    id: 'usul-farsh',
    term: 'Usul & Farsh al-Huruf',
    arabic: 'الأُصول وفَرْش الحروف',
    shortDef: 'Universal recurring rules (Usul) vs. word-specific readings (Farsh).',
    plainEnglish:
      'Usul are general phonetic principles applying throughout the entire Quran (Mim al-Jam\', Madd, Hamzah). Farsh covers individual word differences scattered across the 114 surahs.',
    exampleAr: 'مَلِكِ يَوْمِ الدِّينِ (فرش) | بِمَا أُنزِلَ (أصول)',
    exampleEn: 'Maliki without alif is Farsh; Qasr of Munfasil is Usul.',
    category: 'foundation',
  },
  {
    id: 'khulf',
    term: 'Khulf (Wajhan)',
    arabic: 'الخُلْف (وجهان)',
    shortDef: 'Two authentic ways transmitted from the same Rawi.',
    plainEnglish:
      'When two readings are authentically transmitted from Qaloon via al-Shatibiyyah (e.g., Fath or Taqlil on التَّوْرَاةَ), the reciter may choose either while honoring Tahrirat.',
    exampleAr: 'التَّوْرَاةَ: الفتح [والتقليل]',
    exampleEn: 'At-Tawrah: pure Fath [or Taqlil].',
    category: 'foundation',
  },
  {
    id: 'tafarrud',
    term: 'Tafarrud',
    arabic: 'التَّفَرُّد',
    shortDef: 'A reading unique to Imam Nafi\' or Qaloon among the Seven/Ten.',
    plainEnglish:
      'There are 34 documented readings where Imam Nafi\' (or Qaloon specifically, as in تَعَدُّوا with ikhtilas and أَنَا إِلَّا with affirmed alif) stands uniquely apart from the other Imams.',
    exampleAr: 'باب النَّبِيءُ | يَقُولُ (البقرة ٢١٤) | أَنَا إِلَّا (الأعراف ١٨٨)',
    exampleEn: 'Reading an-Nabi\' with hamzah is Nafi\'s most famous Tafarrud.',
    category: 'foundation',
  },
  {
    id: 'ramz-qaloon',
    term: 'Rumuz of Nafi\' & Qaloon',
    arabic: 'رموز نافع وقالون في الشاطبية',
    shortDef: 'Individual letters أ (Nafi\') & ب (Qaloon), plus group codes سما، مدني، حرمي.',
    plainEnglish:
      'In Matn al-Shatibiyyah, Imam Nafi\' is coded by أ (Alif), Qaloon specifically by ب (Ba\'), and Warsh by ج (Jim). Group words containing Nafi\' include سما (Nafi\', Ibn Kathir, Abu \'Amr), مدني (Nafi\' + Abu \'Amr or Madinah), and حرمي (Nafi\' + Ibn Kathir).',
    exampleAr: 'أ = نافع | ب = قالون | سما = نافع وابن كثير وأبو عمرو',
    exampleEn: 'Whenever you see ب or أ or سما in al-Shatibiyyah, Qaloon is included.',
    category: 'rumuz',
  },
  {
    id: 'mim-al-jam',
    term: 'Mim al-Jam\' & Silah',
    arabic: 'مِيم الجَمْع وصِلتُها',
    shortDef: 'Plural masculine mim ending — Sukun primary [or 2/4-count waw Silah].',
    plainEnglish:
      'The final mim denoting masculine plurality (لَهُمْ، عَلَيْهِمْ، أَنتُمْ). Qaloon primarily reads it sakin like Hafs, and secondarily adds a dammah extended into a waw (2 counts before normal letters; 2 or 4 before hamzat qat\').',
    exampleAr: 'عَلَيْهِمْ غَيْرِ [عَلَيْهِمُۥ غَيْرِ]',
    exampleEn: '\'Alayhim ghayri [or \'alayhimu ghayri].',
    category: 'madd',
  },
  {
    id: 'madd-munfasil',
    term: 'Madd Munfasil',
    arabic: 'المَدّ المُنْفَصِل',
    shortDef: 'Madd at the end of one word followed by hamzah at the start of the next.',
    plainEnglish:
      'Qaloon\'s primary face is Qasr (2 counts), with Tawassut (4 counts) as his secondary Shatibiyyah face.',
    exampleAr: 'بِمَا أُنزِلَ (٢) [بِمَآ أُنزِلَ (٤)]',
    exampleEn: 'Bima unzila (2 counts primary [or 4 counts]).',
    category: 'madd',
  },
  {
    id: 'madd-muttasil',
    term: 'Madd Muttasil',
    arabic: 'المَدّ المُتَّصِل',
    shortDef: 'Madd followed by hamzah inside the same word.',
    plainEnglish:
      'In Tariq al-Shatibiyyah, Qaloon strictly holds Madd Muttasil for 4 counts (Tawassut)—including all words where Nafi\' adds a hamzah such as النَّبِيءُ and الْبَرِيئَةِ.',
    exampleAr: 'السَّمَاءِ | النَّبِيٓءُ (٤ حركات)',
    exampleEn: 'As-sama\'i / an-Nabi\'u — always 4 counts.',
    category: 'madd',
  },
  {
    id: 'ha-kinayah',
    term: 'Ha\' al-Kinayah (Qasr vs. Silah)',
    arabic: 'هاء الكِناية',
    shortDef: 'The singular third-person masculine pronoun suffix (-hu / -hi).',
    plainEnglish:
      'Qaloon omits Silah (Qasr) in specific verbs like يُؤَدِّهِ، نُؤْتِهِ، نُوَلِّهِ، نُصْلِهِ، أَرْجِهِ، فَأَلْقِهِ، وَيَتَّقِهِ (with kasrah on qaf), and فِيهِ مُهَانًا, while permitting both Qasr [primary] and Silah in يَأْتِهِ [20:75].',
    exampleAr: 'وَيَتَّقِهِ فَأُولَٰئِكَ | فِيهِ مُهَانًا',
    exampleEn: 'Wa-yattaqihi (kasrah on qaf & ha\', no silah).',
    category: 'madd',
  },
  {
    id: 'idkhal',
    term: 'Idkhal (Alif Insertion)',
    arabic: 'الإِدْخَال',
    shortDef: 'Inserting a 2-count separating alif between two hamzahs in one word.',
    plainEnglish:
      'Qaloon\'s hallmark in two-hamzah words: before softening the second hamzah, he inserts a short 2-count alif between the two hamzahs (except in أَئِمَّةً, ءَامَنتُمْ, and ءَأَلِهَتُنَا).',
    exampleAr: 'ءَأَنذَرْتَهُمْ ← ءَٰا۬نذَرْتَهُمْ',
    exampleEn: 'A-andhartahum → aa-[soft-a]ndhartahum.',
    category: 'hamzah',
  },
  {
    id: 'tasheel',
    term: 'Tasheel (Bayna Bayn)',
    arabic: 'التَّسْهِيل (بَيْنَ بَيْنَ)',
    shortDef: 'Softening a hamzah halfway between a crisp glottal stop and its vowel\'s glide.',
    plainEnglish:
      'Instead of a hard glottal stop, the hamzah glides smoothly: open hamzah toward alif, kasrah hamzah toward ya\', dammah hamzah toward waw—without turning fully into a consonant or ha\'.',
    exampleAr: 'هَٰا۬نتُمْ | أَرَءَيْتَ | أَٰٮ۪ذَا',
    exampleEn: 'Softened glide learned through direct listening.',
    category: 'hamzah',
  },
  {
    id: 'ibdal',
    term: 'Ibdal (Substitution)',
    arabic: 'الإِبْدَال',
    shortDef: 'Replacing a hamzah completely with a pure letter (alif, waw, or ya\').',
    plainEnglish:
      'Used by Qaloon in single words (يَاجُوجَ, مُوصَدَةٌ, وَرِيًّا, سَالَ, مِنسَاتَهُ) and across two words when the second hamzah is open after dammah/kasrah (السُّفَهَاءُ وَلَا / السَّمَاءِ يَوِ) or in يَشَاءُ وِلَىٰ.',
    exampleAr: 'السُّفَهَاءُ أَلَا ← السُّفَهَاءُ وَلَا',
    exampleEn: 'As-sufaha\'u ala → as-sufaha\'u wala.',
    category: 'hamzah',
  },
  {
    id: 'isqat',
    term: 'Isqat (Dropping First Hamzah)',
    arabic: 'الإِسْقَاط',
    shortDef: 'Dropping the first of two consecutive open hamzahs across two words.',
    plainEnglish:
      'When two open hamzahs meet across words (جَاءَ أَمْرُنَا), Qaloon drops the first hamzah completely (جَا أَمْرُنَا), reading the alif with 2 counts [or 4 counts].',
    exampleAr: 'جَاءَ أَمْرُنَا ← جَا أَمْرُنَا',
    exampleEn: 'Ja\'a amruna → ja amruna.',
    category: 'hamzah',
  },
  {
    id: 'istifham-mukarrar',
    term: 'Al-Istifham al-Mukarrar',
    arabic: 'الاسْتِفْهَام المُكَرَّر',
    shortDef: 'Eleven Quranic verses with paired rhetorical questions about resurrection.',
    plainEnglish:
      'In 9 of the 11 verses, Qaloon questions in the first (أَٰٮ۪ذَا) and states declaratively in the second (إِنَّا). In An-Naml 67 and Al-\'Ankabut 28–29 he reverses: statement first, question second.',
    exampleAr: 'أَٰٮ۪ذَا كُنَّا تُرَابًا إِنَّا (الرعد ٥)',
    exampleEn: 'Question first, statement second (except Naml 67 & \'Ankabut 28–29).',
    category: 'hamzah',
  },
  {
    id: 'naql',
    term: 'Naql (Vowel Transfer)',
    arabic: 'النَّقْل',
    shortDef: 'Moving a hamzah\'s vowel to the preceding sakin consonant and dropping the hamzah.',
    plainEnglish:
      'Qaloon applies Naql strictly in three words: رِدًا [28:34], ءَالْـَٔانَ [10:51, 91], and عَادًا لُّؤْلَىٰ [53:50].',
    exampleAr: 'رِدْءًا ← رِدًا | عَادًا الْأُولَىٰ ← عَادٗا ٱلُّاؤْلَىٰ',
    exampleEn: 'Three words only (unlike Warsh\'s universal Naql).',
    category: 'hamzah',
  },
  {
    id: 'idgham-saghir',
    term: 'Idgham Saghir',
    arabic: 'الإِدْغَام الصَّغِير',
    shortDef: 'Merging a sakin letter into a following vowelled letter.',
    plainEnglish:
      'Qaloon merges ذ into ت in اتَّخَذتُّ everywhere, merges ب into م in وَيُعَذِّب مَّن [2:284], and has Idgham [primary] or Izhar in ارْكَب مَّعَنَا [11:42] and يَلْهَث ذَّٰلِكَ [7:176].',
    exampleAr: 'ثُمَّ اتَّخَذتُّمُ | وَيُعَذِّب مَّن',
    exampleEn: 'Complete merging of dhal into ta\' and ba\' into mim.',
    category: 'merging',
  },
  {
    id: 'sakt-idraj',
    term: 'Sakt vs. Idraj',
    arabic: 'السَّكْت والإِدْرَاج',
    shortDef: 'Brief breathless pause (Sakt) vs. continuous flow without pause (Idraj).',
    plainEnglish:
      'Qaloon removes all 4 of Hafs\'s obligatory sakts (عِوَجًا، مَرْقَدِنَا، مَنْ رَاقٍ، بَلْ رَانَ), reciting them with normal Idraj/Idgham/Ikhfa\'. He keeps Sakt [or Idgham] in مَالِيَهْۜ هَلَكَ [69:28–29].',
    exampleAr: 'مَن رَّاقٍ | بَل رَّانَ (إدغام بلا سكت)',
    exampleEn: 'Normal merging without Hafs\'s breathless pause.',
    category: 'stopping',
  },
  {
    id: 'imalah-kubra',
    term: 'Imalah Kubra',
    arabic: 'الإِمَالَة الكُبْرَى',
    shortDef: 'Full inclination of fathah/alif toward kasrah/ya\'.',
    plainEnglish:
      'Qaloon performs Major Imalah in strictly ONE word in the entire Quran: ه۪ارٍ [At-Tawbah 9:109].',
    exampleAr: 'عَلَىٰ شَفَا جُرُفٍ ه۪ارٍ',
    exampleEn: 'Qaloon\'s sole Imalah in the Quran.',
    category: 'shading',
  },
  {
    id: 'taqlil',
    term: 'Taqlil (Bayna Bayn)',
    arabic: 'التَّقْلِيل (الإمالة الصغرى)',
    shortDef: 'Midpoint vowel shading halfway between pure Fath and Major Imalah.',
    plainEnglish:
      'In Tariq al-Shatibiyyah (primary consensus), Qaloon permits Taqlil strictly as a secondary face on التَّوْر۪ىٰةَ (with pure Fath primary).',
    exampleAr: 'التَّوْرَىٰةَ [التَّوْر۪ىٰةَ]',
    exampleEn: 'Pure Fath primary [or Taqlil secondary].',
    category: 'shading',
  },
  {
    id: 'ikhtilas',
    term: 'Ikhtilas',
    arabic: 'الاخْتِلَاس',
    shortDef: 'Pronouncing roughly two-thirds of a short vowel briskly.',
    plainEnglish:
      'Qaloon\'s primary face in فَنِع۪مَّا، نِع۪مَّا، تَع۬دُّوا، يَه۬دِّي، and يَخ۬صِّمُونَ—a swift, lightened vowel [with full Sukun as the secondary face in brackets].',
    exampleAr: 'فَنِع۪مَّا [فَنِعْمَّا]',
    exampleEn: 'Two-thirds quick kasrah on \'ayn [or full sukun].',
    category: 'shading',
  },
  {
    id: 'ishmam-harakah',
    term: 'Ishmam of a Vowel (سِيءَ / سِيئَتْ)',
    arabic: 'إِشْمَام الكَسْرَة صَوْتَ الضَّمّ',
    shortDef: 'Blending 1/3 dammah followed immediately by 2/3 kasrah on the sin.',
    plainEnglish:
      'Distinct from silent lip-rounding at a pause: in سِيءَ [11:77; 29:33] and سِيئَتْ [67:27], Qaloon starts the sin with a brief u-shade (1/3) gliding into an i-vowel (2/3)—mastered only through oral instruction.',
    exampleAr: 'سِ۫ىٓءَ بِهِمْ | سِ۫يٓـَٔتْ وُجُوهُ',
    exampleEn: 'Compound u+i vowel sound on the sin.',
    category: 'shading',
  },
  {
    id: 'iltiqa-sakinayn',
    term: 'Iltiqa\' al-Sakinayn (Damm)',
    arabic: 'ضَمّ السَّاكن الأوَّل لِالْتِقَاء السَّاكِنَيْن',
    shortDef: 'Vowelling the first sakin with dammah before a permanently dammah-initial hamzat al-wasl.',
    plainEnglish:
      'Where Hafs uses kasrah (فَمَنِ اضْطُرَّ، قُلِ ادْعُوا، مَحْظُورًا انظُرْ), Qaloon uses dammah (فَمَنُ اضْطُرَّ، قُلُ ادْعُوا، مَحْظُورَنُ انظُرْ) to harmonize with the verb\'s inherent dammah.',
    exampleAr: 'وَقَالَتُ اخْرُجْ | أَوُ انقُصْ',
    exampleEn: 'Dammah harmonizing with the third letter\'s permanent dammah.',
    category: 'stopping',
  },
  {
    id: 'yaat-idafah',
    term: 'Ya\'at al-Idafah',
    arabic: 'ياءات الإِضَافَة',
    shortDef: 'First-person singular possessive ya\' alternating between fathah and sukun.',
    plainEnglish:
      'Qaloon opens almost every Ya\' al-Idafah before hamzat qat\' or hamzat al-wasl (إِنِّيَ أَعْلَمُ، عَهْدِيَ الظَّالِمِينَ) and reads sukun before non-hamzah letters (including وَمَحْيَايْ، مَعِي، لِي، بَيْتِي [71:28]).',
    exampleAr: 'إِنِّيَ أَعْلَمُ | وَمَحْيَآيْ',
    exampleEn: 'Opened before hamzah; sakin in mahyay, ma\'i, li.',
    category: 'foundation',
  },
  {
    id: 'yaat-zawaid',
    term: 'Ya\'at al-Zawa\'id',
    arabic: 'الياءات الزَّوَائِد',
    shortDef: 'Final ya\'s omitted from the Uthmani script but pronounced in wasl.',
    plainEnglish:
      'Qaloon affirms 19 extra ya\'s in continuous recitation (wasl) and drops them when stopping (waqf), has paired khulf in 2:186, and affirms يَاعِبَادِي [43:68] in both wasl and waqf.',
    exampleAr: 'يَوْمَ يَأْتِۦ لَا (وصلاً) | يَاعِبَادِي (وصلاً ووقفاً)',
    exampleEn: 'Pronounced when continuing, dropped on pause (except 43:68).',
    category: 'stopping',
  },
  {
    id: 'tahrir',
    term: 'Tahrir (Tahrirat)',
    arabic: 'التَّحْرِير (التَّحْرِيرَات)',
    shortDef: 'Verifying valid vs. forbidden combinations of variable rules inside one ayah.',
    plainEnglish:
      'Ensures a reciter does not accidentally mix incompatible transmission chains (tarkib). Classic Qaloon Tahrirat govern التَّوْرَاةَ (5 valid vs. 3 forbidden), هَٰأَنتُمْ (6 valid), and أَنَا إِلَّا (8 valid).',
    exampleAr: 'التوراة + المنفصل + ميم الجمع = ٥ أوجه من الشاطبية',
    exampleEn: 'Five exact valid combinations from al-Shatibiyyah.',
    category: 'tahrirat',
  },
  {
    id: 'madani-awwal',
    term: 'Al-\'Add al-Madani al-Awwal',
    arabic: 'العَدّ المَدَنِيّ الأوَّل',
    shortDef: 'The classical Madinan verse-counting system (6,214 ayahs vs. Kufi 6,236).',
    plainEnglish:
      'Qaloon\'s traditional Madinan Mushafs count 6,214 ayahs (following Abu Ja\'far via Nafi\'), differing from Hafs\'s Kufi count (6,236) at 136 verse-head positions across the Quran.',
    exampleAr: 'الكوفي: ٦٢٣٦ آية | المدني الأول: ٦٢١٤ آية',
    exampleEn: 'Same exact Quranic text—only verse-divider positions differ.',
    category: 'foundation',
  },
];

export const GLOSSARY_BY_ID: Record<string, GlossaryEntry> = Object.fromEntries(
  GLOSSARY_ENTRIES.map((g) => [g.id, g])
);
