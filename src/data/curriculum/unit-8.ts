import type { CourseUnit } from '@/types/qaloon';

export const UNIT_8: CourseUnit = {
  id: 'unit-8',
  order: 8,
  title: 'Recurring Farsh, 34 Tafarrudat, Verse Counting & Sajdahs',
  titleAr: 'الفرش المتكرر والتفردات وعد الآي والسجدات',
  subtitle: 'High-frequency Farsh patterns, Ikhtilas & Ishmam, Nafi\'/Qaloon\'s 34 unique readings, Madani I (6,214) vs. Kufi (6,236), and 11 Sajdahs.',
  scopeBadge: 'Farsh & Mushaf Mastery',
  estimatedMinutes: 20,
  colorTone: 'purple',
  lessons: [
    {
      id: 'u8-l1',
      unitId: 'unit-8',
      order: 1,
      title: 'Sukun on وَهْوَ / وَهْيَ & High-Frequency Recurring Farsh',
      subtitle: 'Learn the recurring words that instantly make your recitation sound authentically Madinan across all 30 Juz\'.',
      estimatedMinutes: 7,
      xpReward: 50,
      baytRange: 'Bayt 449–450, 494, 503, 538, 681',
      unlocksSrsCardIds: ['srs-u8-huwa-hiya', 'srs-u8-recurring-farsh'],
      steps: [
        {
          type: 'concept',
          id: 'u8-l1-s1',
          eyebrow: 'Instant Recognition',
          title: 'Qaloon\'s Top Recurring Farsh Patterns',
          summary:
            'While our 114-Surah Farsh Explorer catalogs all 1,459 individual entries, mastering these recurring word families unlocks hundreds of verses immediately!',
          keyPoints: [
            {
              primaryEn: '1. Sukun on هُوَ & هِيَ after و، ف، ل everywhere (وَهْوَ، فَهْوَ، لَهْوَ، وَهْيَ، فَهْيَ، لَهْيَ) and after ثُمَّ in Al-Qasas 28:61 (ثُمَّ هْوَ — in wasl only). Exception: يُمِلَّ هُوَ [2:282] keeps dammah unanimously.',
            },
            {
              primaryEn: '2. Kasrah & Fathah shifts: الْبِيُوتَ / بِيُوتِكُمْ (kasrah everywhere), يَحْسِبُ / تَحْسِبَنَّ (kasrah on sin everywhere), يَابُنَيِّ (kasrah on ya\' in ALL 6 places including As-Saffat 37:102!), and مُبَيَّنَاتٍ (fathah on ya\' in 24:34, 24:46, 65:11).',
            },
            {
              primaryEn: '3. Sukun shifts: خُطْوَٰتِ (sukun on ta\' everywhere), أُكْلَهَا / أُكْلُهَا (sukun on kaf everywhere), أُذْنٌ / الْأُذْنَ (sukun on dhal everywhere), الْقُدْسِ (sukun on dal everywhere).',
            },
            {
              primaryEn: '4. Shaddah & Verb shifts: تَذَّكَّرُونَ (shaddah on dhal wherever Hafs reads تَذَكَّرُونَ), يُحْزِنُك (dammah on ya\' + kasrah on zay everywhere EXCEPT Al-Anbiya\' 21:103 where it is لَا يَحْزُنُهُمُ), مَلِكِ [1:4], يُخَادِعُونَ [2:9].',
            },
          ],
          glossaryIds: ['usul-farsh'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u8-l1-s2',
          title: 'Bayt 449–450, 494, 503 & 538: Recurring Farsh in Hirz al-Amani',
          plainEnglishGuide:
            'Look at how Surah al-Baqarah\'s Farsh lines establish standing rules that carry all the way to Surah an-Nas (وَهْوَ, خُطْوَٰتِ, الْبِيُوتَ, يَحْسِبُ).',
          baytIds: [
            'bayt_baqarah_449',
            'bayt_baqarah_450',
            'bayt_baqarah_494',
            'bayt_baqarah_503',
            'bayt_baqarah_538',
          ],
          focusTip: 'Explore all 1,459 Farsh differences surah-by-surah anytime in the 114-Surah Farsh Explorer!',
        },
      ],
    },
    {
      id: 'u8-l2',
      unitId: 'unit-8',
      order: 2,
      title: 'Ikhtilas, Vowel Ishmam & the 34 Tafarrudat',
      subtitle: 'Subtle phonetic gems: brisk two-thirds vowels in 5 words, u→i Ishmam on سِيءَ, and Nafi\'/Qaloon\'s 34 unique readings.',
      estimatedMinutes: 7,
      xpReward: 50,
      baytRange: 'Bayt 448, 506, 536',
      unlocksSrsCardIds: ['srs-u8-ikhtilas-ishmam'],
      steps: [
        {
          type: 'concept',
          id: 'u8-l2-s1',
          eyebrow: 'Subtle Phonetic Mastery',
          title: 'Ikhtilas (5 Places) & Audible Vowel Ishmam (سِيءَ / سِيئَتْ)',
          summary:
            'These two delicate techniques are taught strictly by ear (mushafahah) and showcase Qaloon\'s extraordinary phonetic refinement.',
          keyPoints: [
            {
              primaryEn: 'Ikhtilas (Primary) [or Full Sukun (Iskan)]: occurs in 5 famous places — فَنِع۪مَّا [2:271], نِع۪مَّا [4:58], لَا تَع۬دُّوا [4:154], لَا يَه۬دِّي [10:35], and وَهُمْ يَخ۬صِّمُونَ [36:49]. Pronounce ~2/3 of the short vowel swiftly (al-muqaddam), or pure sukun.',
              secondaryBracketEn: 'or: full Sukun (Iskan — فَنِعْمَّا / تَعْدُّوا / يَهْدِّي / يَخْصِّمُونَ)',
              footnoteIds: ['fn-ikhtilas-iskan-taysir'],
            },
            {
              primaryEn: 'Vowel Ishmam in سِ۫ىٓءَ [11:77; 29:33] & سِ۫يٓـَٔتْ [67:27]: blend 1/3 dammah smoothly into 2/3 kasrah on the sin (unlike Hafs\'s pure kasrah). Note that قِيلَ, غِيضَ, حِيلَ, and سِيقَ stay pure kasrah for Qaloon!',
            },
            {
              primaryEn: 'The 34 Tafarrudat: Imam Nafi\' (and Qaloon specifically in تَع۬دُّوا [4:154] and أَنَا إِلَّا) has 34 documented readings unique among the Seven—such as حَتَّىٰ يَقُولُ الرَّسُولُ [2:214, dammah on lam!], النَّبِيءُ everywhere, عَسِيتُمْ [2:246; 47:22, kasrah on sin], and لَا يَظْلِمُونَ فَتِيلًا.',
            },
          ],
          glossaryIds: ['ikhtilas', 'ishmam-harakah', 'tafarrud'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u8-l2-s2',
          title: 'Bayt 448, 506 & 536: سِيءَ, حَتَّىٰ يَقُولُ & نِعِمَّا',
          plainEnglishGuide:
            'Inspect Imam al-Shatibi\'s exact wording on Ishmam of سِيءَ (448), Nafi\'s exclusive raf\' in حَتَّىٰ يَقُولُ [2:214] (506), and Ikhtilas/Iskan of نِعِمَّا (536).',
          baytIds: ['bayt_baqarah_448', 'bayt_baqarah_506', 'bayt_baqarah_536'],
          focusTip: 'View the complete, searchable 34 Tafarrudat table inside the Farsh Explorer → "34 Tafarrudat & 11 Sajdahs" tab!',
        },
      ],
    },
    {
      id: 'u8-l3',
      unitId: 'unit-8',
      order: 3,
      title: 'Kufi (6,236) vs. Madani I (6,214) Verse Counting & 11 Sajdahs',
      subtitle: 'Why printed Qaloon Mushafs differ in verse numbers at 136 positions and mark 11 prostration verses.',
      estimatedMinutes: 6,
      xpReward: 50,
      unlocksSrsCardIds: ['srs-u8-verse-counts', 'srs-u8-sajdahs-11'],
      steps: [
        {
          type: 'concept',
          id: 'u8-l3-s1',
          eyebrow: 'Reading a Printed Qaloon Mushaf',
          title: 'Same Exact Quranic Words — Different Verse-Head Dividers',
          summary:
            'If you open a printed Tunisian or Libyan Qaloon Mushaf alongside a Hafs Mushaf, you will quickly notice the verse numbers shifting by 1 or 2—even though not a single word was added or removed! This comes from the prophetic science of \'Ilm al-Fawasil (verse counting).',
          keyPoints: [
            {
              primaryEn: 'Kufi (Hafs) = 6,236 ayahs vs. Al-\'Add al-Madani al-Awwal (Qaloon\'s traditional count from Nafi\' via Abu Ja\'far) = 6,214 ayahs — a net difference of 22 across 136 specific verse-head positions.',
              footnoteIds: ['fn-madani-verse-counts'],
            },
            {
              primaryEn: 'Classic Example — Surah al-Fatihah: BOTH count 7 ayahs! Kufi counts Basmalah as Ayah 1 and keeps صِرَاطَ ... وَلَا الضَّالِّينَ as Ayah 7. Madani I does NOT count Basmalah as Ayah 1, and instead places Ayah 6 at أَنْعَمْتَ عَلَيْهِمْ and Ayah 7 at وَلَا الضَّالِّينَ!',
            },
            {
              primaryEn: 'Muqatta\'at: Kufi counts الم, المص, المر, كهيعص, طه, طسم, يس, حم as separate ayahs; Madani I does NOT count any standalone letter-openings as verse ends.',
            },
            {
              primaryEn: 'Eleven Prostration Verses (Sajdahs): Following the Madinan Maliki school, Qaloon Mushafs mark 11 Sajdahs—omitting the 2nd Sajdah of Al-Hajj [22:77] and the 3 Mufassal Sajdahs (An-Najm, Al-Inshiqaq, Al-\'Alaq).',
              footnoteIds: ['fn-sajdahs-11'],
            },
          ],
          glossaryIds: ['madani-awwal'],
        },
        {
          type: 'reading_challenge',
          id: 'u8-l3-s2',
          prompt: 'How do Kufi (Hafs) and Madani I (Qaloon) both arrive at exactly 7 ayahs in Surah al-Fatihah?',
          ayahRef: 'Surah al-Fatihah (1)',
          wordAr: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ ۝ غَيْرِ الْمَغْضُوبِ',
          hafsNote: 'Kufi numbers Basmalah as Ayah 1.',
          options: [
            { id: 'a', label: 'Madani I omits Basmalah from the count and places Ayah 6 at أَنْعَمْتَ عَلَيْهِمْ and Ayah 7 at وَلَا الضَّالِّينَ' },
            { id: 'b', label: 'Madani I counts Surah al-Fatihah as only 6 ayahs' },
            { id: 'c', label: 'Madani I adds an extra word at the end' },
          ],
          correctOptionId: 'a',
          explanation: 'Both Kufi and Madani I count 7 ayahs in Al-Fatihah by shifting one verse boundary: Kufi counts Basmalah (#1), whereas Madani I counts أَنْعَمْتَ عَلَيْهِمْ (#6).',
          footnoteIds: ['fn-madani-verse-counts'],
        },
      ],
    },
  ],
  masteryQuiz: [
    {
      id: 'u8-q1',
      kind: 'reading',
      prompt: 'In which verse does Qaloon keep DAMMAH on هُوَ after a lam (NOT putting sukun)?',
      arabicContext: 'أَوْ لَا يَسْتَطِيعُ أَن يُمِلَّ هُوَ',
      ayahRef: 'Al-Baqarah 2:282',
      options: [
        { id: 'a', label: 'أَن يُمِلَّ هُوَ [2:282] — because the lam is part of a verb, not the particle لَـ' },
        { id: 'b', label: 'لَهْوَ خَيْرُ الرَّازِقِينَ [22:58]' },
        { id: 'c', label: 'ثُمَّ هْوَ يَوْمَ الْقِيَامَةِ [28:61]' },
      ],
      correctOptionId: 'a',
      explanation: 'All reciters keep dammah in يُمِلَّ هُوَ [2:282]; Qaloon puts sukun only after the particles و، ف، ل and after ثُمَّ in 28:61 (in wasl).',
    },
    {
      id: 'u8-q2',
      kind: 'reading',
      prompt: 'Which verse is Imam Nafi\'s famous grammatical Tafarrud with raf\' (dammah on the lam)?',
      arabicContext: 'حَتَّىٰ يَقُولُ الرَّسُولُ',
      ayahRef: 'Al-Baqarah 2:214',
      options: [
        { id: 'a', label: 'حَتَّىٰ يَقُولُ الرَّسُولُ [2:214]' },
        { id: 'b', label: 'بَل رَّانَ [83:14]' },
        { id: 'c', label: 'قُلُ ادْعُوا [17:56]' },
      ],
      correctOptionId: 'a',
      explanation: 'Imam Nafi\' stands alone among the Seven in reading حَتَّىٰ يَقُولُ with dammah on the lam in Al-Baqarah 2:214.',
    },
    {
      id: 'u8-q3',
      kind: 'usul',
      prompt: 'What are the total ayah counts of Kufi (Hafs) vs. Al-\'Add al-Madani al-Awwal (Qaloon)?',
      options: [
        { id: 'a', label: 'Kufi = 6,236 ayahs vs. Madani I = 6,214 ayahs (136 verse-head differences)' },
        { id: 'b', label: 'Kufi = 6,214 ayahs vs. Madani I = 6,236 ayahs' },
        { id: 'c', label: 'Both have 6,236 ayahs with identical verse numbers' },
      ],
      correctOptionId: 'a',
      explanation: 'Dr. Damrah documents all 136 verse-head differences between Kufi (6,236) and Madani I (6,214)—available interactively in our Farsh Explorer!',
      footnoteIds: ['fn-madani-verse-counts'],
    },
    {
      id: 'u8-q4',
      kind: 'usul',
      prompt: 'How many prostration verses (Sajdahs) are marked in traditional Madinan Qaloon Mushafs?',
      options: [
        { id: 'a', label: '11 Sajdahs (omitting Al-Hajj 2nd, An-Najm, Al-Inshiqaq, and Al-\'Alaq)' },
        { id: 'b', label: '15 Sajdahs (matching Hafs)' },
        { id: 'c', label: '7 Sajdahs only' },
      ],
      correctOptionId: 'a',
      explanation: 'Traditional Qaloon Mushafs mark 11 Sajdahs following the Madinan Maliki tradition.',
      footnoteIds: ['fn-sajdahs-11'],
    },
  ],
};
