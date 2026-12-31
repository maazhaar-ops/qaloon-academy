import type { CourseUnit } from '@/types/qaloon';

export const UNIT_7: CourseUnit = {
  id: 'unit-7',
  order: 7,
  title: 'Ya\'at al-Idafah, Ya\'at al-Zawa\'id & Tahrirat Mastery',
  titleAr: 'ياءات الإضافة والزوائد وتحريرات الشاطبية',
  subtitle: 'Opening possessive ya\'s before hamzah, 19 extra ya\'s in wasl, and mastering Qaloon\'s famous Tahrirat rules.',
  scopeBadge: 'Ya\'at & Tahrirat',
  estimatedMinutes: 22,
  colorTone: 'amber',
  lessons: [
    {
      id: 'u7-l1',
      unitId: 'unit-7',
      order: 1,
      title: 'Ya\'at al-Idafah: Open Before Hamzah, Sakin on وَمَحْيَآيْ & مَعِي',
      subtitle: 'Learn the 6 clean buckets of Ya\'at al-Idafah and Qaloon\'s sole khulf in رَبِّي إِنَّ [41:50].',
      estimatedMinutes: 7,
      xpReward: 50,
      baytRange: 'Bayt 390–419',
      unlocksSrsCardIds: ['srs-u7-yaat-idafah', 'srs-u7-rabbi-inna'],
      steps: [
        {
          type: 'concept',
          id: 'u7-l1-s1',
          eyebrow: 'Possessive Ya\' Rules',
          title: 'The Six Buckets of Ya\'at al-Idafah in Qaloon',
          summary:
            'Out of 212 disputed possessive ya\'s in the Quran, Qaloon follows an extraordinarily consistent principle: OPEN (fathah) before hamzah (with a compact list of exceptions) and SUKUN before almost every non-hamzah letter.',
          keyPoints: [
            {
              primaryEn: '1. Before OPEN hamzah (أَ): Fathah everywhere (إِنِّيَ أَعْلَمُ [2:30]) EXCEPT 9 sakin places: فَاذْكُرُونِي أَذْكُرْكُمْ [2:152], أَرِنِي أَنظُرْ [7:143], تَفْتِنِّي أَلَا [9:49], وَتَرْحَمْنِي أَكُن [11:47], فَاتَّبِعْنِي أَهْدِكَ [19:43], أَوْزِعْنِي أَنْ [27:19; 46:15], ذَرُونِي أَقْتُلْ [40:26], and ادْعُونِي أَسْتَجِبْ [40:60].',
            },
            {
              primaryEn: '2. Before KASRAH hamzah (إِ): Fathah everywhere (مِنِّيَ إِلَّا [2:249], أَنصَارِيَ إِلَى [3:52]) EXCEPT 10 sakin places (7:14; 12:33, 100; 15:36; 28:34; 38:79; 40:41, 43; 46:15 [ذُرِّيَّتِي إِنِّي]; 63:10) — plus ONE khulf: رَبِّيَ إِنَّ [Fussilat 41:50] takes Fathah [or Sukun]!',
              secondaryBracketEn: 'رَبِّي إِنَّ [41:50]: Fathah [or Sukun]',
              footnoteIds: ['fn-rabbi-inna-khulf'],
            },
            {
              primaryEn: '3. Before DAMMAH hamzah (أُ): Fathah in 8 places (e.g., وَإِنِّيَ أُعِيذُهَا [3:36], عَذَابِيَ أُصِيبُ [7:156]), and SUKUN in 2 places: بِعَهْدِي أُوفِ [2:40] and ءَاتُونِي أُفْرِغْ [18:96].',
            },
            {
              primaryEn: '4. Before hamzat al-wasl with ال (14 places): Fathah in ALL 14 (including عَهْدِيَ الظَّالِمِينَ [2:124]). Before bare hamzat al-wasl (7 places): Fathah in 4 (لِنَفْسِيَ اذْهَبْ [20:41], ذِكْرِيَ اذْهَبَا [20:42], قَوْمِيَ اتَّخَذُوا [25:30], بَعْدِيَ اسْمُهُ [61:6]) and Sukun in 3 (7:144; 20:30–31; 25:27).',
            },
            {
              primaryEn: '5. Before NON-hamzah letters: High-alert Hafs differences! Qaloon reads SUKUN on وَمَحْيَآيْ [6:162 — 6-count Madd Lazim!], all 9 non-hamzah places of مَعِي, لِي [14:22; 20:18; 27:20; 38:23, 69; 44:21], and بَيْتِي [71:28], while OPENING وَمَمَاتِيَ [6:162], بَيْتِيَ [2:125; 22:26], وَجْهِيَ [3:20; 6:79], وَمَا لِيَ [36:22], and وَلِيَ دِينِ [109:6].',
            },
          ],
          glossaryIds: ['yaat-idafah'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u7-l1-s2',
          title: 'Bayt 390, 400, 406 & 413: Qaloon\'s Ya\'at al-Idafah Anchors',
          plainEnglishGuide:
            'Look at these four anchor lines from Hirz al-Amani: Nafi\' opens before open/kasrah/dammah hamzahs, and reads sakin وَمَحْيَآيْ [6:162].',
          baytIds: [
            'bayt_yaat_idafah_390',
            'bayt_yaat_idafah_400',
            'bayt_yaat_idafah_406',
            'bayt_yaat_idafah_413',
          ],
          focusTip: 'Remember the clean pair in Al-An\'am 6:162: Hafs says وَمَحْيَايَ وَمَمَاتِي; Qaloon flips BOTH → وَمَحْيَآيْ (6 counts!) وَمَمَاتِيَ!',
        },
      ],
    },
    {
      id: 'u7-l2',
      unitId: 'unit-7',
      order: 2,
      title: 'Ya\'at al-Zawa\'id (19 in Wasl, 2:186 Khulf & يَاعِبَادِي)',
      subtitle: 'Unwritten final ya\'s affirmed in continuous recitation, plus the scholarly footnote on التَّلَاقِ & التَّنَادِ.',
      estimatedMinutes: 7,
      xpReward: 50,
      baytRange: 'Bayt 422–436',
      unlocksSrsCardIds: ['srs-u7-yaat-zawaid'],
      steps: [
        {
          type: 'concept',
          id: 'u7-l2-s1',
          eyebrow: 'Extra Unwritten Ya\'s',
          title: 'How Qaloon Handles Ya\'at al-Zawa\'id',
          summary:
            'Ya\'at al-Zawa\'id are final ya\'s omitted from the Uthmani script yet transmitted orally. In Tariq al-Shatibiyyah, Qaloon affirms 19 extra ya\'s strictly in continuous recitation (wasl) and drops them on pause (waqf)—plus two special verses.',
          keyPoints: [
            {
              primaryEn: '19 Obligatory Wasl-Only Affirmations (dropped on waqf): 3:20 (اتَّبَعَنِۦ), 11:105 (يَأْتِۦ), 17:62 (أَخَّرْتَنِۦ), 17:97 & 18:17 (الْمُهْتَدِۦ), 18:24 (يَهْدِيَنِۦ), 18:39 (تَرَنِۦ أَنَا), 18:40 (يُؤْتِيَنِۦ), 18:64 (نَبْغِۦ), 18:66 (تُعَلِّمَنِۦ), 20:93 (تَتَّبِعَنِۦ), 27:36 (أَتُمِدُّونَنِۦ), 40:38 (اتَّبِعُونِۦ), 42:32 (الْجَوَارِۦ), 50:41 (الْمُنَادِۦ), 54:8 (الدَّاعِۦ), 89:4 (يَسْرِۦ), 89:15 (أَكْرَمَنِۦ), and 89:16 (أَهَانَنِۦ).',
            },
            {
              primaryEn: 'Paired Khulf in Al-Baqarah 2:186 (الدَّاعِ إِذَا دَعَانِ): Primary = drop both ya\'s in wasl like Hafs.',
              secondaryBracketEn: 'or: affirm BOTH ya\'s in wasl (الدَّاعِۦ إِذَا دَعَانِۦ); never mix one with the other!',
              footnoteIds: ['fn-dai-daan'],
            },
            {
              primaryEn: 'Affirmed in BOTH Wasl & Waqf (1 place): يَاعِبَادِي لَا خَوْفٌ [Az-Zukhruf 43:68] — written and pronounced with ya\' in both continuing and pausing (and فَمَا آتَانِيَ اللَّهُ [27:36]: open ya\' in wasl, drop on waqf).',
            },
            {
              primaryEn: 'التَّلَاقِ [40:15] & التَّنَادِ [40:32]: Primary Shatibiyyah consensus (Damrah) drops the ya\' as a single face (per al-Taysir); scholarly divergence (Al-Qasim / Siddiq) is detailed in the footnote.',
              footnoteIds: ['fn-talaq-tanad-taysir'],
            },
          ],
          glossaryIds: ['yaat-zawaid'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u7-l2-s2',
          title: 'Bayt 422, 425 & 436: Wasl-Only Affirmation & الدَّاعِ دَعَانِ',
          plainEnglishGuide:
            'Bayt 422 states the core principle that Nafi\' and Abu \'Amr affirm Ya\'at al-Zawa\'id in wasl only (dropping on waqf), while Bayt 436 covers Qaloon\'s paired khulf in 2:186.',
          baytIds: ['bayt_yaat_zawaid_422', 'bayt_yaat_zawaid_425', 'bayt_yaat_zawaid_436'],
          focusTip: 'Whenever a Ya\' Zawa\'id is followed by a hamzat qat\' (like إِن تَرَنِۦ أَنَا [18:39] or الدَّاعِۦ إِذَا [2:186]), it triggers Madd Munfasil (2 or 4 counts)!',
        },
      ],
    },
    {
      id: 'u7-l3',
      unitId: 'unit-7',
      order: 3,
      title: 'Mastering Qaloon\'s Shatibiyyah Tahrirat',
      subtitle: 'The 5 valid vs. 3 forbidden combinations on التَّوْرَاةَ, plus هَٰأَنتُمْ [3:66], أَنَا إِلَّا [46:9], and هَٰؤُلَاءِ إِن [2:31].',
      estimatedMinutes: 8,
      xpReward: 60,
      baytRange: 'Al-Badri vv. 1–4 & Bayt 559–562',
      unlocksSrsCardIds: ['srs-u7-tahrir-tawrah', 'srs-u7-tahrir-haantum'],
      steps: [
        {
          type: 'concept',
          id: 'u7-l3-s1',
          eyebrow: 'Preventing Tarkib (Chain Mixing)',
          title: 'The Four Pillar Tahrirat of Riwayat Qaloon',
          summary:
            'When multiple variable rules appear inside one verse, you cannot combine them blindly—some pairings come from mutually exclusive transmission paths. Master these four pillars and test yourself in the Interactive Tahrirat Simulator!',
          keyPoints: [
            {
              primaryEn: '1. التَّوْرَاةَ + Madd Munfasil + Mim al-Jam\' (8 ayahs: 3:93; 5:46, 66, 68, 110; 7:157; 48:29; 61:6): Strictly 5 VALID faces and 3 FORBIDDEN faces in al-Shatibiyyah!',
              secondaryBracketEn: 'Forbidden: Fath+Qasr+Sukun | Fath+Tawassut+Silah | Taqlil+Qasr+Silah',
              footnoteIds: ['fn-tawrah-tahrir'],
            },
            {
              primaryEn: '2. هَٰأَنتُمْ + Realized Munfasil (e.g., Aal \'Imran 3:66): Changed Munfasil (هَٰا۬نتُمْ) can NEVER exceed realized Munfasil (هَٰؤُلَاءِ) → strictly 6 valid faces (not 8).',
              footnoteIds: ['fn-haantum-tahrir'],
            },
            {
              primaryEn: '3. أَنَا إِلَّا + Munfasil + Mim (Al-Ahqaf 46:9): Affirming the alif of أَنَا must match your Munfasil duration (2 with 2, 4 with 4); dropping it pairs with all 4 Munfasil×Mim combos → 8 valid faces.',
              footnoteIds: ['fn-ana-kasrah'],
            },
            {
              primaryEn: '4. هَٰؤُلَاءِ إِن كُنتُمْ صَادِقِينَ [Al-Baqarah 2:31]: Munfasil (هَٰـ) cannot exceed softened Muttasil (أُولَاءِ إِن) → 3 × 2 × 3 = 18 valid faces.',
            },
          ],
          glossaryIds: ['tahrir'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u7-l3-s2',
          title: 'Al-\'Allamah al-Badri\'s Famous 4-Bayt Poem on التَّوْرَاةَ',
          plainEnglishGuide:
            'Reciters around the world memorize these four lines from Shaykh al-Badri (recorded in StudyQeraat p. 20) so they never slip into any of the three forbidden combinations on التَّوْرَاةَ.',
          baytIds: ['tahrir_badri_1', 'tahrir_badri_2', 'tahrir_badri_3', 'tahrir_badri_4'],
          focusTip: 'Memorize the shortcut: Fath + Qasr = Silah; Fath + Tawassut = Sukun; Taqlil + Qasr = Sukun; Taqlil + Tawassut = BOTH!',
          glossaryIds: ['tahrir'],
        },
        {
          type: 'tahrir_check',
          id: 'u7-l3-s3',
          prompt: 'In Al-Ma\'idah 5:66 (أَقَامُوا التَّوْرَاةَ ... وَمَا أُنزِلَ إِلَيْهِم), which combination is STRICTLY FORBIDDEN in Tariq al-Shatibiyyah?',
          ayahAr: 'وَلَوْ أَنَّهُمْ أَقَامُوا التَّوْرَاةَ وَالْإِنجِيلَ وَمَا أُنزِلَ إِلَيْهِم مِّن رَّبِّهِمْ',
          ayahRef: 'Al-Ma\'idah 5:66',
          options: [
            { id: 'a', label: 'Fath on التَّوْرَاةَ + Qasr (2) on Munfasil + Sukun on Mim al-Jam\'', sublabel: 'Violates al-Badri\'s rule' },
            { id: 'b', label: 'Fath on التَّوْرَاةَ + Qasr (2) on Munfasil + Silah on Mim al-Jam\'', sublabel: 'Valid Face #1' },
            { id: 'c', label: 'Taqlil on التَّوْرَاةَ + Tawassut (4) on Munfasil + Silah on Mim al-Jam\'', sublabel: 'Valid Face #5' },
          ],
          correctOptionId: 'a',
          explanation: 'Surprising to many beginners: even though Qasr + Sukun is Qaloon\'s general baseline, when التَّوْرَاةَ appears with Fath + Qasr, Tariq al-Shatibiyyah REQUIRES Silah of Mim al-Jam\' (forbidding Fath+Qasr+Sukun)!',
          footnoteIds: ['fn-tawrah-tahrir'],
        },
      ],
    },
  ],
  masteryQuiz: [
    {
      id: 'u7-q1',
      kind: 'reading',
      prompt: 'How does Qaloon recite وَمَحْيَايَ وَمَمَاتِي لِلَّهِ [Al-An\'am 6:162]?',
      arabicContext: 'وَمَحْيَآيْ وَمَمَاتِيَ لِلَّهِ رَبِّ الْعَالَمِينَ',
      ayahRef: 'Al-An\'am 6:162',
      options: [
        { id: 'a', label: 'Sukun on وَمَحْيَآيْ (6-count Madd Lazim) and Fathah on وَمَمَاتِيَ' },
        { id: 'b', label: 'Fathah on وَمَحْيَايَ and Sukun on وَمَمَاتِي like Hafs' },
        { id: 'c', label: 'Sukun on both words' },
      ],
      correctOptionId: 'a',
      explanation: 'Qaloon flips both words relative to Hafs: sakin ya\' in وَمَحْيَآيْ (6 counts!) and open ya\' in وَمَمَاتِيَ.',
    },
    {
      id: 'u7-q2',
      kind: 'usul',
      prompt: 'Which single Ya\' al-Idafah before a kasrah hamzah has khulf (Fathah [or Sukun]) for Qaloon in al-Shatibiyyah?',
      options: [
        { id: 'a', label: 'رَبِّي إِنَّ [Fussilat 41:50]' },
        { id: 'b', label: 'ذُرِّيَّتِي إِنِّي [Al-Ahqaf 46:15]' },
        { id: 'c', label: 'عَهْدِيَ الظَّالِمِينَ [Al-Baqarah 2:124]' },
      ],
      correctOptionId: 'a',
      explanation: 'Al-Qasim, Damrah, and Siddiq unanimously confirm رَبِّي إِنَّ [41:50] carries the khulf, while ذُرِّيَّتِي إِنِّي [46:15] takes Sukun only.',
      footnoteIds: ['fn-rabbi-inna-khulf'],
    },
    {
      id: 'u7-q3',
      kind: 'tahrir',
      prompt: 'How many combinations are valid vs. forbidden when التَّوْرَاةَ meets BOTH Madd Munfasil and Mim al-Jam\' in Tariq al-Shatibiyyah?',
      options: [
        { id: 'a', label: '5 valid combinations and 3 forbidden combinations' },
        { id: 'b', label: 'All 8 combinations are valid' },
        { id: 'c', label: 'Only 2 combinations are valid' },
      ],
      correctOptionId: 'a',
      explanation: 'Strictly 5 valid and 3 forbidden (Fath+Qasr+Sukun, Fath+Tawassut+Silah, Taqlil+Qasr+Silah).',
      footnoteIds: ['fn-tawrah-tahrir'],
    },
    {
      id: 'u7-q4',
      kind: 'reading',
      prompt: 'Which extra ya\' (Ya\' Zawa\'id) does Qaloon affirm in BOTH continuous recitation (wasl) AND stopping (waqf)?',
      options: [
        { id: 'a', label: 'يَاعِبَادِي لَا خَوْفٌ [Az-Zukhruf 43:68]' },
        { id: 'b', label: 'يَوْمَ يَأْتِۦ [Hud 11:105]' },
        { id: 'c', label: 'دَعْوَةَ الدَّاعِ إِذَا دَعَانِ [Al-Baqarah 2:186]' },
      ],
      correctOptionId: 'a',
      explanation: 'While Qaloon affirms 19 Ya\'at al-Zawa\'id in wasl only (dropping them on waqf), يَاعِبَادِي [43:68] is affirmed in BOTH wasl and waqf.',
    },
  ],
};
