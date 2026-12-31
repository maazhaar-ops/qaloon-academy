import type { CourseUnit } from '@/types/qaloon';

export const UNIT_4: CourseUnit = {
  id: 'unit-4',
  order: 4,
  title: 'Al-Hamzatayn in One Word & Repeated Interrogation',
  titleAr: 'الهمزتان من كلمة والاستفهام المكرر',
  subtitle: 'Qaloon\'s iconic Idkhal + Tasheel glide, the 3 non-Idkhal exceptions, all 11 repeated questions, and ءَالذَّكَرَيْنِ.',
  scopeBadge: 'Hamzah Engine Part 1',
  estimatedMinutes: 24,
  colorTone: 'purple',
  lessons: [
    {
      id: 'u4-l1',
      unitId: 'unit-4',
      order: 1,
      title: 'Idkhal + Tasheel Across All Three Vowel Pairs',
      subtitle: 'Inserting a crisp 2-count separating alif before gliding the second hamzah smoothly.',
      estimatedMinutes: 6,
      xpReward: 50,
      baytRange: 'Bayt 182, 196, 200',
      unlocksSrsCardIds: ['srs-u4-h1-fath', 'srs-u4-h1-kasr-damm'],
      steps: [
        {
          type: 'concept',
          id: 'u4-l1-s1',
          eyebrow: 'Qaloon\'s Acoustic Trademark',
          title: 'One Golden Formula for Two Hamzahs in One Word',
          summary:
            'Whenever an interrogative open hamzah (أَ) meets a second hamzah inside the same word, Qaloon NEVER lets two harsh glottal stops collide. He applies ONE memorable formula across all three vowel types: 2-count Idkhal (alif insertion) + Tasheel (softening the second hamzah).',
          analogy:
            'Imagine placing a smooth 2-beat cushion (Idkhal) between two stones, then polishing the second stone into a silky glide (Tasheel).',
          keyPoints: [
            {
              primaryEn: '1. Open + Open (ءَأَنذَرْتَهُمْ [2:6], ءَأَنتَ [5:116], ءَأَسْجُدُ [17:61]): 2-count alif + Tasheel of 2nd hamzah toward alif (ءَٰا۬نذَرْتَهُمْ).',
            },
            {
              primaryEn: '2. Open + Kasrah (أَإِذَا [13:5], أَإِنَّكُمْ [6:19], أَإِفْكًا [37:86]): 2-count alif + Tasheel of 2nd hamzah toward ya\' (أَٰٮ۪ذَا).',
            },
            {
              primaryEn: '3. Open + Dammah (أَؤُنَبِّئُكُم [3:15], أَؤُنزِلَ [38:8], أَؤُلْقِيَ [54:25]): 2-count alif + Tasheel of 2nd hamzah toward waw (أَٰو۬نَبِّئُكُم).',
            },
            {
              primaryEn: 'Special word ءَا۬عْجَمِيٌّ [Fussilat 41:44]: Qaloon also applies his standard Idkhal + Tasheel (ءَٰا۬عْجَمِيٌّ) — unlike Hafs, who softens WITHOUT Idkhal!',
            },
          ],
          glossaryIds: ['idkhal', 'tasheel'],
        },
        {
          type: 'visual_rule',
          id: 'u4-l1-s2',
          title: 'Step-by-Step Transformation: ءَأَنذَرْتَهُمْ',
          subtitle: 'Watch how Hafs\'s crisp double glottal stop transforms into Qaloon\'s Idkhal + Tasheel.',
          kind: 'word_transform',
          transforms: [
            {
              stage: '1. Hafs Baseline',
              arabic: 'ءَأَنذَرْتَهُمْ',
              transliteration: 'A-andhartahum',
              note: 'Two fully articulated glottal stops back to back.',
            },
            {
              stage: '2. Insert 2-Count Alif (Idkhal)',
              arabic: 'ءَٰ — أَنذَرْتَهُمْ',
              transliteration: 'Aa + andhartahum',
              note: 'Add a natural 2-count separating alif immediately after the first hamzah.',
            },
            {
              stage: '3. Soften 2nd Hamzah (Tasheel)',
              arabic: 'ءَٰا۬نذَرْتَهُمْ',
              transliteration: 'Aa-[soft-a]ndhartahum',
              note: 'Glide the second hamzah halfway between hamzah and alif—no hard stop, no ha\'.',
            },
          ],
          glossaryIds: ['idkhal', 'tasheel'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u4-l1-s3',
          title: 'Bayt 182 & 196: Tasheel & Idkhal in Hirz al-Amani',
          plainEnglishGuide:
            'Bayt 182 assigns Tasheel of the second hamzah to Ahlu Sama (سما = Nafi\', Ibn Kathir, Abu \'Amr), while Bayt 196 specifically awards Idkhal (the separating alif) to Qaloon (ب), Abu \'Amr, and Hisham.',
          baytIds: ['bayt_hamzatayn_182', 'bayt_hamzatayn_196'],
          focusTip: 'This is a huge Qaloon vs. Warsh distinction: Warsh has NO Idkhal (he softens or substitutes directly); Qaloon is the master of Idkhal!',
        },
      ],
    },
    {
      id: 'u4-l2',
      unitId: 'unit-4',
      order: 2,
      title: 'Exceptions: No Idkhal (أَئِمَّةً, ءَامَنتُمْ, ءَأَلِهَتُنَا) & أَشَهِدُوا',
      subtitle: 'Knowing the exact words where Qaloon omits Idkhal—plus his one khulf in Az-Zukhruf 43:19.',
      estimatedMinutes: 6,
      xpReward: 45,
      baytRange: 'Bayt 194, 199, 200',
      unlocksSrsCardIds: ['srs-u4-h1-exceptions', 'srs-u4-ashhidu'],
      steps: [
        {
          type: 'concept',
          id: 'u4-l2-s1',
          eyebrow: 'Precision Exceptions',
          title: 'When Qaloon Drops Idkhal (and Where He Has Two Faces)',
          summary:
            'Only four special cases depart from Qaloon\'s universal "Idkhal + Tasheel" rule—three where Idkhal is omitted completely, and one where both Idkhal and non-Idkhal are permitted.',
          keyPoints: [
            {
              primaryEn: '1. أَئِمَّةً (all 5 places: 9:12, 21:73, 28:5, 28:41, 32:24): Tasheel of the 2nd hamzah toward ya\' WITHOUT Idkhal (أَٮ۪مَّةً).',
              footnoteIds: ['fn-aimmah-taysir'],
            },
            {
              primaryEn: '2. ءَامَنتُمْ [7:123, 20:71, 26:49]: Qaloon reads with interrogative hamzah + Tasheel of 2nd hamzah WITHOUT Idkhal (ءَا۬مَنتُمْ), because three hamzahs converge in origin (أَأَأْمَنتُمْ).',
            },
            {
              primaryEn: '3. ءَأَلِهَتُنَا [Az-Zukhruf 43:58]: Tasheel of 2nd hamzah WITHOUT Idkhal (ءَا۬لِهَتُنَا), likewise because three hamzahs meet in origin.',
            },
            {
              primaryEn: '4. أَشَهِدُوا خَلْقَهُمْ [Az-Zukhruf 43:19]: Nafi\' reads with two hamzahs + sakin shin (أَأُشْهِدُوا). Qaloon softens the 2nd hamzah WITH Idkhal (أَٰو۬شْهِدُوا — primary).',
              secondaryBracketEn: 'or: without Idkhal (أَو۬شْهِدُوا)',
              footnoteIds: ['fn-ashhidu-khulf'],
            },
          ],
          glossaryIds: ['idkhal', 'tasheel'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u4-l2-s2',
          title: 'Bayt 194, 199 & 200: Three-Hamzah Bar, أَئِمَّةً & أَأُشْهِدُوا',
          plainEnglishGuide:
            'Bayt 194 establishes the universal rule barring Idkhal whenever three hamzahs converge (ءَامَنتُمْ & ءَأَلِهَتُنَا); Bayt 199 covers أَئِمَّةً; and Bayt 200 details open+dammah Idkhal.',
          baytIds: ['bayt_hamzatayn_194', 'bayt_hamzatayn_199', 'bayt_hamzatayn_200'],
          focusTip: 'Also note أَأَذهَبْتُمْ [46:20]: Hafs reads a single hamzah (أَذْهَبْتُمْ), whereas Qaloon reads interrogative double hamzah with Idkhal + Tasheel (أَٰا۬ذْهَبْتُمْ)!',
        },
      ],
    },
    {
      id: 'u4-l3',
      unitId: 'unit-4',
      order: 3,
      title: 'Al-Istifham al-Mukarrar (All 11 Verses)',
      subtitle: 'Question first, statement second in 9 places—and the famous 2-surah reversal.',
      estimatedMinutes: 6,
      xpReward: 45,
      unlocksSrsCardIds: ['srs-u4-istifham-11'],
      steps: [
        {
          type: 'concept',
          id: 'u4-l3-s1',
          eyebrow: 'Repeated Interrogation',
          title: 'Mastering All 11 Repeated-Question Verses in One Rule',
          summary:
            'Eleven times in the Quran, disbelievers express disbelief in resurrection or immorality with paired clauses ("When we are dust... shall we really be raised?"). Where Hafs questions in BOTH halves, Imam Nafi\' (and Qaloon) questions in ONLY ONE half!',
          keyPoints: [
            {
              primaryEn: 'Default Rule (9 out of 11 verses): QUESTION in the 1st clause (with Idkhal + Tasheel: أَٰٮ۪ذَا / أَٰٮ۪نَّكُمْ), STATEMENT (Ikhbar) in the 2nd clause (إِنَّا / إِنَّكُمْ).',
            },
            {
              primaryEn: 'The 9 default verses: Ar-Ra\'d 13:5, Al-Isra\' 17:49 & 17:98, Al-Mu\'minun 23:82, As-Sajdah 32:10, As-Saffat 37:16 & 37:53, Al-Waqi\'ah 56:47, An-Nazi\'at 79:10–11.',
            },
            {
              primaryEn: 'THE TWO REVERSALS: An-Naml 27:67 (إِذَا كُنَّا تُرَابًا ... أَٰٮ۪نَّا لَمُخْرَجُونَ) and Al-\'Ankabut 29:28–29 (إِنَّكُمْ لَتَأْتُونَ الْفَاحِشَةَ ... أَٰٮ۪نَّكُمْ لَتَأْتُونَ الرِّجَالَ) — STATEMENT FIRST, QUESTION SECOND!',
            },
          ],
          glossaryIds: ['istifham-mukarrar', 'idkhal'],
        },
        {
          type: 'hafs_compare',
          id: 'u4-l3-s2',
          title: 'Default Pattern (13:5) vs. Reversed Pattern (27:67)',
          ayahRef: 'Ar-Ra\'d 13:5 vs. An-Naml 27:67',
          intro: 'See Qaloon\'s default rule side-by-side with his famous reversal in Surah An-Naml.',
          hafsBaseline: {
            arabic: 'أَإِذَا كُنَّا تُرَابًا أَإِنَّا (١٣:٥ و ٢٧:٦٧)',
            transliteration: 'A-idha ... a-inna (Hafs questions in BOTH halves in both surahs)',
            explanation: 'Hafs reads two interrogatives in almost every repeated-interrogation verse.',
          },
          variants: [
            {
              label: '9 Default Verses (e.g. Ar-Ra\'d 13:5)',
              badgeTone: 'emerald',
              arabic: 'أَٰٮ۪ذَا كُنَّا تُرَابًا إِنَّا لَفِي خَلْقٍ جَدِيدٍ',
              transliteration: 'Aa-[soft-i]dha kunna turaban inna ...',
              explanation: 'Question first (Idkhal + Tasheel), plain statement second (إِنَّا).',
              readers: [{ name: 'Imam Nafi\'', ramz: 'أ' }],
            },
            {
              label: '2 Reversed Verses (An-Naml 27:67 & Al-\'Ankabut 29:28–29)',
              badgeTone: 'amber',
              arabic: 'إِذَا كُنَّا تُرَابًا وَآبَاؤُنَا أَٰٮ۪نَّا لَمُخْرَجُونَ',
              transliteration: 'Idha kunna turaban ... aa-[soft-i]nna la-mukhrajun',
              explanation: 'Statement first (إِذَا), Question second (أَٰٮ۪نَّا with Idkhal + Tasheel)!',
              readers: [{ name: 'Imam Nafi\'', ramz: 'أ' }],
            },
          ],
          glossaryIds: ['istifham-mukarrar'],
        },
      ],
    },
    {
      id: 'u4-l4',
      unitId: 'unit-4',
      order: 4,
      title: 'Interrogative Hamzah Before Hamzat al-Wasl (ءَالذَّكَرَيْنِ / ءَاللَّهُ / ءَالْـَٔانَ)',
      subtitle: 'Six places where an interrogative hamzah enters the definite article "al-"—and why ءَالْـَٔانَ gains a 3rd face.',
      estimatedMinutes: 6,
      xpReward: 45,
      baytRange: 'Bayt 229',
      unlocksSrsCardIds: ['srs-u4-al-dhakarayn'],
      steps: [
        {
          type: 'concept',
          id: 'u4-l4-s1',
          eyebrow: 'Six Special Verses',
          title: 'Two Faces in ءَالذَّكَرَيْنِ & ءَاللَّهُ — Three Faces in ءَالْـَٔانَ',
          summary:
            'In six places in the Quran, an interrogative hamzah precedes an open hamzat al-wasl (ال): ءَالذَّكَرَيْنِ [6:143, 144], ءَاللَّهُ [10:59; 27:59], and ءَالْـَٔانَ [10:51, 91].',
          keyPoints: [
            {
              primaryEn: 'ءَالذَّكَرَيْنِ [6:143, 144] & ءَاللَّهُ [10:59; 27:59]: Primary = 6-count Ibdal (Madd Lazim).',
              secondaryBracketEn: 'or: Tasheel of hamzat al-wasl without Idkhal',
            },
            {
              primaryEn: 'ءَالْـَٔانَ [Yunus 10:51, 91]: Because Qaloon applies Naql to the lam (turning sakin لْ into open لَ), he gets THREE faces in wasl: (1) 6-count Ibdal (primary, honoring original sukun), (2) 2-count Ibdal (honoring the new fathah), (3) Tasheel without Idkhal.',
              secondaryBracketEn: 'or: 2-count Ibdal, or Tasheel (9 faces on waqf!)',
              footnoteIds: ['fn-alan-faces'],
            },
            {
              primaryEn: 'Never apply Idkhal before a sakin letter—so neither ءَالذَّكَرَيْنِ nor ءَاللَّهُ nor ءَالْـَٔانَ ever receives Idkhal.',
            },
          ],
          glossaryIds: ['ibdal', 'tasheel', 'naql'],
        },
        {
          type: 'reading_challenge',
          id: 'u4-l4-s2',
          prompt: 'Why does Qaloon have THREE faces in continuous recitation on ءَالْـَٔانَ [10:51, 91], whereas Hafs only has TWO?',
          ayahRef: 'Yunus 10:51 & 10:91',
          wordAr: 'ءَآلْـَٔانَ',
          hafsNote: 'Hafs does NOT perform Naql, so the lam remains permanently sakin (allowing only 6-count Ibdal or Tasheel).',
          options: [
            { id: 'a', label: 'Qaloon\'s Naql gives the lam a fathah, adding 2-count Ibdal alongside 6-count Ibdal and Tasheel' },
            { id: 'b', label: 'Qaloon adds 4-count Idkhal before the lam' },
            { id: 'c', label: 'Qaloon drops the interrogative hamzah completely' },
          ],
          correctOptionId: 'a',
          explanation: 'With Naql transferring the hamzah\'s fathah onto the lam, reciters may either honor the original sukun (6-count Ibdal — primary), honor the new fathah (2-count Ibdal), or apply Tasheel!',
          footnoteIds: ['fn-alan-faces'],
        },
      ],
    },
  ],
  masteryQuiz: [
    {
      id: 'u4-q1',
      kind: 'reading',
      prompt: 'How does Qaloon recite أَؤُنَبِّئُكُم [Aal \'Imran 3:15]?',
      arabicContext: 'أَٰو۬نَبِّئُكُم بِخَيْرٍ',
      ayahRef: 'Aal \'Imran 3:15',
      options: [
        { id: 'a', label: '2-count Idkhal alif + Tasheel of the 2nd hamzah toward waw' },
        { id: 'b', label: 'Tasheel without Idkhal' },
        { id: 'c', label: 'Both hamzahs realized crisply like Hafs' },
      ],
      correctOptionId: 'a',
      explanation: 'For open + dammah hamzahs in one word, Qaloon applies 2-count Idkhal + Tasheel toward waw (single face in 3:15).',
    },
    {
      id: 'u4-q2',
      kind: 'usul',
      prompt: 'Which set lists ALL THREE one-word double-hamzah cases where Qaloon OMITS Idkhal completely?',
      options: [
        { id: 'a', label: 'أَئِمَّةً (5 places), ءَامَنتُمْ (3 places), and ءَأَلِهَتُنَا [43:58]' },
        { id: 'b', label: 'ءَأَنذَرْتَهُمْ, أَإِذَا, and أَؤُنَبِّئُكُم' },
        { id: 'c', label: 'ءَا۬عْجَمِيٌّ, أَشَهِدُوا, and أَؤُنزِلَ' },
      ],
      correctOptionId: 'a',
      explanation: 'أَئِمَّةً omits Idkhal by exception; ءَامَنتُمْ and ءَأَلِهَتُنَا omit Idkhal because three hamzahs converge in origin.',
      footnoteIds: ['fn-aimmah-taysir'],
    },
    {
      id: 'u4-q3',
      kind: 'reading',
      prompt: 'Which TWO surahs reverse Qaloon\'s default repeated-interrogation rule (reading Statement 1st, Question 2nd)?',
      options: [
        { id: 'a', label: 'An-Naml [27:67] and Al-\'Ankabut [29:28–29]' },
        { id: 'b', label: 'Ar-Ra\'d [13:5] and Al-Isra\' [17:49]' },
        { id: 'c', label: 'As-Saffat [37:16] and Al-Waqi\'ah [56:47]' },
      ],
      correctOptionId: 'a',
      explanation: 'In 9 of 11 places Qaloon questions first and states second; ONLY in An-Naml 27:67 and Al-\'Ankabut 29:28–29 does he state first and question second.',
    },
    {
      id: 'u4-q4',
      kind: 'reading',
      prompt: 'How does Qaloon read أَشَهِدُوا خَلْقَهُمْ [Az-Zukhruf 43:19]?',
      arabicContext: 'أَٰو۬شْهِدُوا خَلْقَهُمْ [أَو۬شْهِدُوا]',
      ayahRef: 'Az-Zukhruf 43:19',
      options: [
        { id: 'a', label: 'Two hamzahs + sakin shin: Idkhal + Tasheel (primary) [or Tasheel without Idkhal]' },
        { id: 'b', label: 'Single hamzah + open shin like Hafs' },
        { id: 'c', label: 'Two fully realized hamzahs' },
      ],
      correctOptionId: 'a',
      explanation: 'Az-Zukhruf 43:19 is Qaloon\'s unique open+dammah khulf: أَٰو۬شْهِدُوا (with Idkhal — primary) or أَو۬شْهِدُوا (without Idkhal).',
      footnoteIds: ['fn-ashhidu-khulf'],
    },
  ],
};
