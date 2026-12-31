import type { CourseUnit } from '@/types/qaloon';

export const UNIT_3: CourseUnit = {
  id: 'unit-3',
  order: 3,
  title: 'Ha\' al-Kinayah & Its Exceptions',
  titleAr: 'هاء الكناية ومستثنياتها',
  subtitle: 'Clean Qasr across Qaloon\'s shortened verbs, restoring kasrah in وَيَتَّقِهِ, and the sole khulf in يَأْتِهِ.',
  scopeBadge: 'Pronoun Suffixes',
  estimatedMinutes: 12,
  colorTone: 'sky',
  lessons: [
    {
      id: 'u3-l1',
      unitId: 'unit-3',
      order: 1,
      title: 'Qaloon\'s Shortened Ha\' al-Kinayah Verbs',
      subtitle: 'Six classic verbs where Qaloon reads a crisp short kasrah without Silah.',
      estimatedMinutes: 6,
      xpReward: 45,
      baytRange: 'Bayt 161–167',
      unlocksSrsCardIds: ['srs-u3-ha-qasr-list', 'srs-u3-yattaqihi'],
      steps: [
        {
          type: 'concept',
          id: 'u3-l1-s1',
          eyebrow: 'Regular Base + Clean Shortenings',
          title: 'How Qaloon Simplifies Ha\' al-Kinayah Exceptions',
          summary:
            'In general, Qaloon matches Hafs: Ha\' al-Kinayah gets 2-count Silah when sitting between two vowelled letters (لَهُۥ مَا فِي السَّمَاوَاتِ), and 2 or 4 counts before hamzat qat\' (عِندَهُۥ إِلَّا). Where Qaloon stands out is a tight group of verbs where he reads plain Qasr (kasrah WITHOUT Silah).',
          keyPoints: [
            {
              primaryEn: 'يُؤَدِّهِ إِلَيْكَ [3:75 (twice)], نُؤْتِهِ مِنْهَا [3:145 (twice); 42:20], نُوَلِّهِ مَا تَوَلَّىٰ وَنُصْلِهِ جَهَنَّمَ [4:115]: Qaloon reads plain kasrah WITHOUT Silah (Qasr) — unlike Hafs\'s Silah.',
            },
            {
              primaryEn: 'أَرْجِهِ وَأَخَاهُ [7:111; 26:36] and فَأَلْقِهِ إِلَيْهِمْ [27:28]: Qaloon reads plain kasrah WITHOUT Silah (no hamzah, no sukun) — unlike Hafs\'s sukun (أَرْجِهْ / فَأَلْقِهْ).',
            },
            {
              primaryEn: 'وَيَتَّقِهِ فَأُولَٰئِكَ [An-Nur 24:52]: Qaloon reads KASRAH on the qaf AND plain kasrah without Silah on the ha\' (wa-yattaqihi) — unlike Hafs\'s sakin qaf (وَيَتَّقْهِ).',
            },
            {
              primaryEn: 'يَرْضَهُ لَكُمْ [Az-Zumar 39:7]: plain short dammah without Silah (Qasr) — identical to Hafs.',
            },
          ],
          glossaryIds: ['ha-kinayah'],
        },
        {
          type: 'hafs_compare',
          id: 'u3-l1-s2',
          title: 'Hafs vs. Qaloon on Key Ha\' al-Kinayah Verbs',
          ayahRef: '3:75, 24:52 & 27:28',
          intro: 'Notice how Qaloon brings all of these exceptions under one clean pattern: short kasrah with no Silah.',
          hafsBaseline: {
            arabic: 'يُؤَدِّهِۦ إِلَيْكَ | فَأَلْقِهْ إِلَيْهِمْ | وَيَتَّقْهِ فَأُولَٰئِكَ',
            transliteration: 'Yu\'addihi (4/5) | fa-alqih (sukun) | wa-yattaqhi (sakin qaf)',
            explanation: 'Hafs mixes long Silah, sukun on the ha\', and sukun on the qaf across these three verses.',
          },
          variants: [
            {
              label: 'Qaloon: Unified Short Kasrah (Qasr)',
              badgeTone: 'emerald',
              arabic: 'يُؤَدِّهِ إِلَيْكَ | فَأَلْقِهِ إِلَيْهِمْ | وَيَتَّقِهِ فَأُولَٰئِكَ',
              transliteration: 'Yu\'addihi | fa-alqihi | wa-yattaqihi (all crisp short -hi)',
              explanation: 'Every single one takes a clean short kasrah without Silah—and notice the kasrah restored on the qaf of وَيَتَّقِهِ!',
              readers: [{ name: 'Qaloon', ramz: 'ب' }],
            },
          ],
          glossaryIds: ['ha-kinayah'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u3-l1-s3',
          title: 'Bayt 161 & 163: Qaloon\'s Qasr in Hirz al-Amani',
          plainEnglishGuide:
            'Imam al-Shatibi explicitly assigns Qasr of يُؤَدِّهِ and its sisters to Qaloon (ب) and clarifies the 4-way split on وَيَتَّقِهِ (where Qaloon takes kasrah on the qaf + Qasr on the ha\').',
          baytIds: ['bayt_ha_kinayah_161', 'bayt_ha_kinayah_163'],
          focusTip: 'Keep the memory hook: for Qaloon, ALL 8 verbs (يُؤَدِّهِ، نُؤْتِهِ، نُوَلِّهِ، نُصْلِهِ، أَرْجِهِ، فَأَلْقِهِ، وَيَتَّقِهِ، يَرْضَهُ) take Qasr—short vowel, zero Silah.',
        },
      ],
    },
    {
      id: 'u3-l2',
      unitId: 'unit-3',
      order: 2,
      title: 'فِيهِ مُهَانًا, أَنسَانِيهِ, عَلَيْهِ اللَّهَ & the Sole Khulf (يَأْتِهِ)',
      subtitle: 'Leaving Hafs\'s anomalies behind, plus Qaloon\'s two faces in Surah Ta-Ha 20:75.',
      estimatedMinutes: 6,
      xpReward: 45,
      baytRange: 'Bayt 163 & 844',
      unlocksSrsCardIds: ['srs-u3-fihi-muhanan', 'srs-u3-yatihi-khulf'],
      steps: [
        {
          type: 'concept',
          id: 'u3-l2-s1',
          eyebrow: 'Standard Arabic Consistency',
          title: 'Three Hafs Exceptions Qaloon Does NOT Share—Plus يَأْتِهِ',
          summary:
            'Hafs has three famous anomalies (Silah on فِيهِۦ مُهَانًا, and dammah on أَنسَانِيهُ & عَلَيْهُ اللَّهَ). Qaloon returns all three to standard Arabic kasrah without Silah—and reserves his ONLY Ha\' al-Kinayah khulf for Ta-Ha 20:75.',
          keyPoints: [
            {
              primaryEn: 'وَيَخْلُدْ فِيهِ مُهَانًا [Al-Furqan 25:69]: plain kasrah WITHOUT Silah (fihi muhanan), because the ha\' follows a sakin ya\'.',
            },
            {
              primaryEn: 'وَمَا أَنسَانِيهِ إِلَّا الشَّيْطَانُ [Al-Kahf 18:63] & بِمَا عَاهَدَ عَلَيْهِ اللَّهَ [Al-Fath 48:10]: plain kasrah on the ha\' (ansanihi / \'alayhi-llaha), never Hafs\'s dammah.',
            },
            {
              primaryEn: 'وَمَن يَأْتِهِ مُؤْمِنًا [Ta-Ha 20:75]: Qaloon\'s SOLE Ha\' al-Kinayah khulf! Primary face = Qasr (يَأْتِهِ, short kasrah).',
              secondaryBracketEn: 'or: Silah (يَأْتِهِۦ, 2-count ya\' like Hafs)',
              footnoteIds: ['fn-yati-khulf'],
            },
          ],
          glossaryIds: ['ha-kinayah', 'khulf'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u3-l2-s2',
          title: 'Bayt 844: Why Hafs Stands Alone on أَنسَانِيهُ & عَلَيْهُ اللَّهَ',
          plainEnglishGuide:
            'In Surah al-Kahf, Imam al-Shatibi notes that dammah on أَنسَانِيهُ and عَلَيْهُ اللَّهَ belongs strictly to Hafs—every other canonical reciter, including Qaloon, reads pure kasrah.',
          baytIds: ['bayt_kahf_844'],
          focusTip: 'Remember that because عَلَيْهِ اللَّهَ now has a kasrah before Allah\'s Name, the lam of اللَّهَ becomes LIGHT (tarqiq) in Qaloon—unlike Hafs\'s heavy lam!',
        },
        {
          type: 'reading_challenge',
          id: 'u3-l2-s3',
          prompt: 'How does Qaloon pronounce the Name of Allah in بِمَا عَاهَدَ عَلَيْهِ اللَّهَ [Al-Fath 48:10]?',
          ayahRef: 'Al-Fath 48:10',
          wordAr: 'بِمَا عَاهَدَ عَلَيْهِ اللَّهَ',
          hafsNote: 'Hafs reads عَلَيْهُ اللَّهَ with dammah on the ha\', making the lam of Allah heavy (tafkhim).',
          options: [
            { id: 'a', label: 'Kasrah on the ha\' (عَلَيْهِ) → LIGHT lam (tarqiq) on اللَّهَ', arabic: 'عَلَيْهِ اللَّهَ' },
            { id: 'b', label: 'Dammah on the ha\' → heavy lam like Hafs' },
            { id: 'c', label: '2-count Silah on the ha\' before اللَّهَ' },
          ],
          correctOptionId: 'a',
          explanation: 'Because Qaloon reads kasrah on عَلَيْهِ, the lam of the Majestic Name immediately following a kasrah automatically shifts to tarqiq (light)!',
        },
      ],
    },
  ],
  masteryQuiz: [
    {
      id: 'u3-q1',
      kind: 'reading',
      prompt: 'How does Qaloon recite فَأَلْقِهْ إِلَيْهِمْ [An-Naml 27:28]?',
      arabicContext: 'فَأَلْقِهِ إِلَيْهِمْ',
      ayahRef: 'An-Naml 27:28',
      options: [
        { id: 'a', label: 'Plain short kasrah without Silah (fa-alqihi)' },
        { id: 'b', label: 'Sukun on the ha\' like Hafs (fa-alqih)' },
        { id: 'c', label: '2-count or 4-count Silah before إِلَيْهِمْ' },
      ],
      correctOptionId: 'a',
      explanation: 'Qaloon reads both أَرْجِهِ and فَأَلْقِهِ with a crisp short kasrah (Qasr), neither sukun nor Silah.',
    },
    {
      id: 'u3-q2',
      kind: 'usul',
      prompt: 'Which single Ha\' al-Kinayah exception gives Qaloon TWO valid faces (Qasr primary [or Silah]) in Tariq al-Shatibiyyah?',
      options: [
        { id: 'a', label: 'وَمَن يَأْتِهِ مُؤْمِنًا [Ta-Ha 20:75]' },
        { id: 'b', label: 'يُؤَدِّهِ إِلَيْكَ [Aal \'Imran 3:75]' },
        { id: 'c', label: 'وَيَخْلُدْ فِيهِ مُهَانًا [Al-Furqan 25:69]' },
      ],
      correctOptionId: 'a',
      explanation: 'يَأْتِهِ [20:75] is Qaloon\'s sole Ha\' al-Kinayah exception with khulf: Qasr (primary) or Silah (secondary).',
      footnoteIds: ['fn-yati-khulf'],
    },
    {
      id: 'u3-q3',
      kind: 'reading',
      prompt: 'How does Qaloon read وَيَتَّقْهِ فَأُولَٰئِكَ [An-Nur 24:52]?',
      arabicContext: 'وَيَتَّقِهِ فَأُولَٰئِكَ',
      ayahRef: 'An-Nur 24:52',
      options: [
        { id: 'a', label: 'Kasrah on the qaf + short kasrah without Silah on the ha\'' },
        { id: 'b', label: 'Sukun on the qaf + short kasrah on the ha\' like Hafs' },
        { id: 'c', label: 'Kasrah on the qaf + 2-count Silah on the ha\'' },
      ],
      correctOptionId: 'a',
      explanation: 'Qaloon restores kasrah on the qaf and keeps the ha\' short (Qasr): wa-yattaqihi.',
    },
  ],
};
