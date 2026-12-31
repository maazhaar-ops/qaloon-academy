import type { CourseUnit } from '@/types/qaloon';

export const UNIT_5: CourseUnit = {
  id: 'unit-5',
  order: 5,
  title: 'Two Hamzahs Across Two Words & Single Hamzah',
  titleAr: 'الهمزتان من كلمتين والهمز المفرد',
  subtitle: 'Drop or soften the 1st on matching vowels, alter the 2nd on differing vowels, plus النَّبِيءُ and single-hamzah shifts.',
  scopeBadge: 'Hamzah Engine Part 2',
  estimatedMinutes: 24,
  colorTone: 'rose',
  lessons: [
    {
      id: 'u5-l1',
      unitId: 'unit-5',
      order: 1,
      title: 'Two Matching-Vowel Hamzahs Across Two Words',
      subtitle: 'Qaloon changes the FIRST hamzah: Isqat on open+open, Tasheel on kasrah/dammah, plus بِالسُّوِّ إِلَّا.',
      estimatedMinutes: 6,
      xpReward: 50,
      baytRange: 'Bayt 204–205',
      unlocksSrsCardIds: ['srs-u5-h2-open', 'srs-u5-h2-kasr-damm', 'srs-u5-bissu-illa'],
      steps: [
        {
          type: 'concept',
          id: 'u5-l1-s1',
          eyebrow: 'Rule of Symmetry',
          title: 'Same Vowels Across Two Words → Change the FIRST Hamzah',
          summary:
            'Whenever a word ending in a hamzah meets a second word starting with a hamzah carrying the EXACT SAME vowel, Qaloon modifies the FIRST hamzah and keeps the SECOND crisp and realized.',
          keyPoints: [
            {
              primaryEn: '1. Open + Open (جَاءَ أَمْرُنَا [11:40], شَاءَ أَنشَرَهُ [80:22]): DROP (Isqat) the 1st hamzah completely → جَا أَمْرُنَا, reading the alif with Qasr (2 counts — primary).',
              secondaryBracketEn: 'or: Tawassut (4 counts)',
              footnoteIds: ['fn-dropped-hamzah-madd'],
            },
            {
              primaryEn: '2. Kasrah + Kasrah (هَٰؤُلَاءِ إِن [2:31], النِّسَاءِ إِلَّا [4:24]): SOFTEN (Tasheel) the 1st hamzah toward ya\', holding the preceding madd 4 counts (primary).',
              secondaryBracketEn: 'or: Qasr (2 counts)',
              footnoteIds: ['fn-dropped-hamzah-madd'],
            },
            {
              primaryEn: '3. Dammah + Dammah (أَوْلِيَاءُ أُولَٰئِكَ [46:32] — ONLY place in the Quran!): SOFTEN (Tasheel) the 1st hamzah toward waw, holding the alif 4 counts (primary).',
              secondaryBracketEn: 'or: Qasr (2 counts)',
            },
            {
              primaryEn: 'Special Exception — بِالسُّوءِ إِلَّا [Yusuf 12:53]: Primary face = Ibdal + Idgham into a doubled kasrah waw with no madd (بِالسُّوِّ إِلَّا).',
              secondaryBracketEn: 'or: standard Tasheel of 1st hamzah (4 or 2 counts)',
              footnoteIds: ['fn-bissu-illa'],
            },
          ],
          glossaryIds: ['isqat', 'tasheel', 'ibdal'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u5-l1-s2',
          title: 'Bayt 204 & 205: Tasheel of 1st Hamzah & بِالسُّوءِ إِلَّا',
          plainEnglishGuide:
            'Imam al-Shatibi pairs Qaloon and al-Bazzi on softening the first kasrah/dammah hamzah (Bayt 204), then devotes Bayt 205 specifically to their famous Ibdal + Idgham exception on بِالسُّوِّ إِلَّا [12:53].',
          baytIds: ['bayt_hamzatayn_kalimatayn_204', 'bayt_hamzatayn_kalimatayn_205'],
          focusTip: 'Notice the clean logic: when the 1st hamzah is DROPPED completely (جَا أَمْرُنَا), 2 counts comes first; when a softened TRACE remains (هَٰؤُلَآٮ۪ إِن), 4 counts comes first (with al-Taysir\'s preference footnoted!).',
        },
      ],
    },
    {
      id: 'u5-l2',
      unitId: 'unit-5',
      order: 2,
      title: 'Five Differing-Vowel Pairs Across Two Words',
      subtitle: 'Whenever the two vowels differ, keep the 1st hamzah crisp and change ONLY the 2nd.',
      estimatedMinutes: 6,
      xpReward: 50,
      baytRange: 'Bayt 209–212',
      unlocksSrsCardIds: ['srs-u5-h2-diff'],
      steps: [
        {
          type: 'concept',
          id: 'u5-l2-s1',
          eyebrow: 'Universal Sama Rule',
          title: 'Differing Vowels Across Two Words → Always Change the SECOND Hamzah',
          summary:
            'Out of six mathematical pairs of differing vowels, five occur in the Quran (kasrah + dammah never occurs). Qaloon joins all of Ahlu Sama (Nafi\', Ibn Kathir, Abu \'Amr) in keeping the first hamzah realized and transforming the SECOND.',
          keyPoints: [
            {
              primaryEn: '1. Open + Kasrah (تَفِيءَ إِلَىٰ [49:9], شُهَدَاءَ إِذْ [2:133]): Tasheel of 2nd hamzah toward ya\'.',
            },
            {
              primaryEn: '2. Open + Dammah (جَاءَ أُمَّةً [23:44] — sole Quranic place!): Tasheel of 2nd hamzah toward waw.',
            },
            {
              primaryEn: '3. Dammah + Open (السُّفَهَاءُ أَلَا [2:13], نَشَاءُ أَصَبْنَاهُم [7:100]): Pure Ibdal of 2nd hamzah into an open WAW → السُّفَهَاءُ وَلَا.',
            },
            {
              primaryEn: '4. Kasrah + Open (السَّمَاءِ أَوِ [8:32], هَٰؤُلَاءِ أَهْدَىٰ [4:51]): Pure Ibdal of 2nd hamzah into an open YA\' → السَّمَاءِ يَوِ.',
            },
            {
              primaryEn: '5. Dammah + Kasrah (يَشَاءُ إِلَىٰ [2:142], الشُّهَدَاءُ إِذَا [2:282]): Primary = Pure Ibdal of 2nd hamzah into a kasrah WAW (يَشَاءُ وِلَىٰ).',
              secondaryBracketEn: 'or: Tasheel of 2nd hamzah toward ya\' (يَشَاءُ ٮ۪لَىٰ)',
            },
          ],
          glossaryIds: ['ibdal', 'tasheel'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u5-l2-s2',
          title: 'Bayt 209–212: Mastering All Five Differing Pairs in Verse',
          plainEnglishGuide:
            'Memorize these 4 lines and you unlock the entire differing-vowel system for Nafi\', Ibn Kathir, and Abu \'Amr simultaneously.',
          baytIds: [
            'bayt_hamzatayn_kalimatayn_209',
            'bayt_hamzatayn_kalimatayn_210',
            'bayt_hamzatayn_kalimatayn_211',
            'bayt_hamzatayn_kalimatayn_212',
          ],
          focusTip: 'Simple rule of thumb: "First is Fathah → Tasheel; Second is Fathah → Ibdal; Neither is Fathah (Damm+Kasr) → BOTH (Ibdal waw [or Tasheel ya\'])!"',
        },
      ],
    },
    {
      id: 'u5-l3',
      unitId: 'unit-5',
      order: 3,
      title: 'Single Hamzah Additions (النَّبِيءُ, هُزُؤًا, كُفُؤًا, مِيكَآئِلَ, زَكَرِيَّآءُ)',
      subtitle: 'Where Imam Nafi\' pronounces a crisp hamzah—plus Qaloon\'s two Al-Ahzab exceptions.',
      estimatedMinutes: 6,
      xpReward: 45,
      baytRange: 'Bayt 458–460, 473, 553',
      unlocksSrsCardIds: ['srs-u5-nabi-hamzah'],
      steps: [
        {
          type: 'concept',
          id: 'u5-l3-s1',
          eyebrow: 'Nafi\'s Signature Hamzahs',
          title: 'Words Where Qaloon Adds a Realized Hamzah',
          summary:
            'Imam Nafi\' preserves classical Hijazi hamzah in several famous words where Hafs uses a glide (ya\' or waw). Remember that whenever an added hamzah follows a madd letter, it triggers Qaloon\'s 4-count Madd Muttasil!',
          keyPoints: [
            {
              primaryEn: 'النَّبِيءُ / النَّبِيئِينَ / النُّبُوءَةَ / الْأَنْبِيَاءِ: realized hamzah + 4-count Muttasil throughout the Quran—Imam Nafi\'s most recognizable Tafarrud!',
            },
            {
              primaryEn: 'Two Al-Ahzab Wasl Exceptions: لِلنَّبِيِّ إِنْ [33:50] and بُيُوتَ النَّبِيِّ إِلَّا [33:53] — in continuous recitation Qaloon applies Ibdal + Idgham like Hafs (doubled ya\'), restoring the hamzah ONLY if stopping (لِلنَّبِيءْ).',
              footnoteIds: ['fn-nabi-two-exceptions'],
            },
            {
              primaryEn: 'هُزُؤًا (all 11 places) & كُفُؤًا [112:4]: dammah on zay/fa\' + open hamzah (huzu\'an / kufu\'an) instead of Hafs\'s waw.',
            },
            {
              primaryEn: 'الْبَرِيٓئَةِ [98:6, 7], مِيكَآئِلَ [2:98 — without ya\' after hamzah!], زَكَرِيَّآءُ / زَكَرِيَّآءَ (all 7 places), and وَأَوْصَىٰ [2:132] — all with realized hamzah (and 4-count Muttasil where preceded by madd).',
            },
          ],
          glossaryIds: ['tafarrud', 'madd-muttasil'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u5-l3-s2',
          title: 'Bayt 458–459 & 473: النَّبِيءُ, Al-Ahzab Exceptions & مِيكَآئِلَ',
          plainEnglishGuide:
            'Look closely at Bayt 458–459: Imam al-Shatibi awards النَّبِيءُ exclusively to Nafi\', then immediately singles out Qaloon\'s wasl merging in Al-Ahzab 33:50 & 33:53.',
          baytIds: ['bayt_baqarah_458', 'bayt_baqarah_459', 'bayt_baqarah_473'],
          focusTip: 'Watch out for مِيكَآئِلَ [2:98]: Nafi\' reads hamzah + short kasrah + lam (Mika\'ila, NO ya\' after the hamzah!), while Hafs reads مِيكَىٰلَ without hamzah.',
        },
      ],
    },
    {
      id: 'u5-l4',
      unitId: 'unit-5',
      order: 4,
      title: 'Single Hamzah Drops, Ibdal & Tasheel (يَاجُوجَ, مُوصَدَةٌ, وَرِيًّا, اللَّائِي, هَٰا۬نتُمْ)',
      subtitle: 'Complete inventory of Qaloon\'s single-hamzah simplifications.',
      estimatedMinutes: 6,
      xpReward: 45,
      baytRange: 'Bayt 220, 559, 1114',
      unlocksSrsCardIds: ['srs-u5-hamz-mufrad-ibdal'],
      steps: [
        {
          type: 'concept',
          id: 'u5-l4-s1',
          eyebrow: 'Smoothing Single Hamzahs',
          title: 'Where Qaloon Softens, Substitutes, or Drops a Single Hamzah',
          summary:
            'Unlike al-Susi or Warsh (who substitute almost every sakin hamzah), Qaloon leaves normal sakin hamzahs realized (يُؤْمِنُونَ، يَأْمُرُونَ) and applies Ibdal, Hadhf, or Tasheel strictly to specific authenticated words.',
          keyPoints: [
            {
              primaryEn: 'Ibdal to Alif/Waw/Ya\': يَاجُوجَ وَمَاجُوجَ [18:94; 21:96], مِنسَاتَهُ [34:14], سَالَ [70:1], مُوصَدَةٌ [90:20; 104:8], and رِئْيًا → وَرِيًّا [19:74 — Ibdal + Idgham]. In لِأَهَبَ [19:19]: realized hamzah primary.',
              secondaryBracketEn: 'in لِأَهَبَ [19:19]: or open ya\' (لِيَهَبَ)',
            },
            {
              primaryEn: 'Dropping the Hamzah (Hadhf): الصَّابِينَ [2:62; 22:17] & الصَّابُونَ [5:69], يُضَاهُونَ [9:30], دَكًّا [18:98], مُرْجَوْنَ [9:106], تُرْجِي [33:51], and لَيْكَةَ [26:176; 38:13].',
            },
            {
              primaryEn: 'Single-Hamzah Tasheel: هَٰا۬نتُمْ [3:66, 119; 4:109; 47:38] (with 2 or 4 counts on هَٰـ), أَرَٮ۬يْتَ / أَفَرَٮ۬يْتَ (Tasheel of 2nd hamzah), and اللَّائِي [33:4; 58:2; 65:4 (twice)] (drop ya\' + Tasheel of hamzah with 4 or 2 counts in wasl; on waqf: Tasheel with rawm or sakin ya\' 6/4/2).',
            },
            {
              primaryEn: 'Also note: لَا تَأْمَنَّا [Yusuf 12:11] has Ishmam (primary) [or Ikhtilas/Rawm], identical to Hafs.',
            },
          ],
          glossaryIds: ['ibdal', 'tasheel'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u5-l4-s2',
          title: 'Bayt 220, 559 & 1114: وَرِيًّا, هَٰا۬نتُمْ & مُوصَدَةٌ',
          plainEnglishGuide:
            'Explore how Hirz al-Amani links these exact single-hamzah words to Imam Nafi\' and Qaloon.',
          baytIds: ['bayt_hamz_mufrad_220', 'bayt_imran_559', 'bayt_balad_1114'],
          focusTip: 'Remember that هَٰا۬نتُمْ triggers one of Qaloon\'s cleanest Tahrirat in Aal \'Imran 3:66 (studied in Unit 7 and playable in the Tahrirat Simulator!).',
        },
      ],
    },
  ],
  masteryQuiz: [
    {
      id: 'u5-q1',
      kind: 'reading',
      prompt: 'How does Qaloon connect السُّفَهَاءُ أَلَا [Al-Baqarah 2:13]?',
      arabicContext: 'أَلَا إِنَّهُمْ هُمُ السُّفَهَاءُ وَلَا',
      ayahRef: 'Al-Baqarah 2:13',
      options: [
        { id: 'a', label: 'Pure Ibdal of the 2nd hamzah into an open waw: السُّفَهَاءُ وَلَا' },
        { id: 'b', label: 'Drop the 1st hamzah completely' },
        { id: 'c', label: 'Tasheel of the 2nd hamzah toward ya\'' },
      ],
      correctOptionId: 'a',
      explanation: 'Dammah + Open across two words: keep the 1st realized and substitute the 2nd into a pure open waw.',
    },
    {
      id: 'u5-q2',
      kind: 'reading',
      prompt: 'What is Qaloon\'s foremost face (al-muqaddam) on بِالسُّوءِ إِلَّا [Yusuf 12:53]?',
      arabicContext: 'لَأَمَّارَةٌ بِالسُّوِّ إِلَّا مَا رَحِمَ رَبِّي',
      ayahRef: 'Yusuf 12:53',
      options: [
        { id: 'a', label: 'Ibdal + Idgham into a doubled kasrah waw (بِالسُّوِّ إِلَّا) [or Tasheel of 1st hamzah]' },
        { id: 'b', label: 'Drop the 1st hamzah completely (بِالسُّو إِلَّا)' },
        { id: 'c', label: 'Both hamzahs realized like Hafs' },
      ],
      correctOptionId: 'a',
      explanation: 'Explicitly established in Shatibiyyah Bayt 205: بِالسُّوِّ إِلَّا is primary, with regular Tasheel (4 or 2) as secondary.',
      footnoteIds: ['fn-bissu-illa'],
    },
    {
      id: 'u5-q3',
      kind: 'usul',
      prompt: 'Why does Qaloon read لِلنَّبِيِّ إِنْ [33:50] and النَّبِيِّ إِلَّا [33:53] WITHOUT a hamzah in continuous recitation?',
      options: [
        { id: 'a', label: 'Because two kasrah hamzahs meet across words, so Qaloon applies Ibdal + Idgham to doubled ya\' in wasl (restoring hamzah on waqf)' },
        { id: 'b', label: 'Because Qaloon never reads النَّبِيءُ with hamzah anywhere' },
        { id: 'c', label: 'Because those two verses are outside Tariq al-Shatibiyyah' },
      ],
      correctOptionId: 'a',
      explanation: 'Nafi\' reads النَّبِيءُ with hamzah everywhere else; in 33:50 & 33:53 Qaloon merges it in wasl to avoid consecutive kasrah hamzahs, restoring النَّبِيءْ if stopping.',
      footnoteIds: ['fn-nabi-two-exceptions'],
    },
    {
      id: 'u5-q4',
      kind: 'reading',
      prompt: 'How does Qaloon read وَمِيكَىٰلَ [Al-Baqarah 2:98]?',
      arabicContext: 'وَجِبْرِيلَ وَمِيكَآئِلَ',
      ayahRef: 'Al-Baqarah 2:98',
      options: [
        { id: 'a', label: 'وَمِيكَآئِلَ — with hamzah (4-count Muttasil) and short kasrah (NO ya\' after hamzah)' },
        { id: 'b', label: 'وَمِيكَآئِيلَ — with hamzah AND an extra ya\'' },
        { id: 'c', label: 'وَمِيكَىٰلَ — without hamzah like Hafs' },
      ],
      correctOptionId: 'a',
      explanation: 'Imam Nafi\' uniquely reads وَمِيكَآئِلَ with hamzah and NO ya\' after it (whereas Ibn Kathir/Hamzah/Kisa\'i add a ya\': وَمِيكَآئِيلَ).',
    },
  ],
};
