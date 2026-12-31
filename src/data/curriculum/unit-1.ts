import type { CourseUnit } from '@/types/qaloon';

export const UNIT_1: CourseUnit = {
  id: 'unit-1',
  order: 1,
  title: 'Foundations: Isti\'adhah, Basmalah & Mim al-Jam\'',
  titleAr: 'الاستعاذة والبسملة وميم الجمع',
  subtitle: 'Begin reciting Qaloon from Surah al-Fatihah with Qaloon\'s iconic Mim al-Jam\' alternation.',
  scopeBadge: 'Core Rhythm Part 1',
  estimatedMinutes: 18,
  colorTone: 'teal',
  lessons: [
    {
      id: 'u1-l1',
      unitId: 'unit-1',
      order: 1,
      title: 'Isti\'adhah & Opening Any Surah',
      subtitle: 'Audible Isti\'adhah, the four joining patterns, and clearing up the al-Musayyibi misconception.',
      estimatedMinutes: 5,
      xpReward: 40,
      unlocksSrsCardIds: ['srs-u1-istiadhah'],
      steps: [
        {
          type: 'concept',
          id: 'u1-l1-s1',
          eyebrow: 'Starting Your Recitation',
          title: 'Isti\'adhah in Riwayat Qaloon',
          summary:
            'Qaloon recites the Isti\'adhah (أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ) audibly (Jahr) in study circles and public recitation, exactly like Hafs—with all four standard ways of joining Isti\'adhah, Basmalah, and the opening of a surah.',
          keyPoints: [
            {
              primaryEn: 'Audible Isti\'adhah (Jahr) is the established narration for Qaloon.',
              secondaryBracketEn: 'whispering (Ikhfa\') is narrated from Nafi\' via al-Musayyibi, not Qaloon',
              footnoteIds: ['fn-istiadhah-ikhfa'],
            },
            {
              primaryEn: 'Four valid opening combinations: (1) Separate all three (Qat\' al-Jami\' — preferred), (2) Join all three, (3) Stop on Isti\'adhah & join Basmalah to Surah, (4) Join Isti\'adhah to Basmalah & stop.',
            },
            {
              primaryEn: 'At the opening of Surah at-Tawbah (no Basmalah): either stop after Isti\'adhah or join directly into بَرَاءَةٌ.',
            },
          ],
          glossaryIds: ['qiraah-riwayah-tariq'],
        },
      ],
    },
    {
      id: 'u1-l2',
      unitId: 'unit-1',
      order: 2,
      title: 'Basmalah Between Two Surahs',
      subtitle: 'Obligatory Basmalah across the Quran, the 3 valid patterns, and the 1 forbidden pattern.',
      estimatedMinutes: 6,
      xpReward: 40,
      baytRange: 'Bayt 100',
      unlocksSrsCardIds: ['srs-u1-basmalah'],
      steps: [
        {
          type: 'concept',
          id: 'u1-l2-s1',
          eyebrow: 'Connecting Surahs',
          title: 'Qaloon Always Recites Basmalah Between Two Surahs',
          summary:
            'Unlike Warsh (who also has Sakt and Wasl without Basmalah), Imam Qaloon ALWAYS separates every two sequential surahs with the Basmalah—matching Hafs completely.',
          keyPoints: [
            {
              primaryEn: 'Three valid patterns: (1) Cut all three (stop → Basmalah → stop → next surah), (2) Cut first, join Basmalah to next surah, (3) Join all three continuously.',
            },
            {
              primaryEn: 'One strictly FORBIDDEN pattern: joining the end of Surah 1 into the Basmalah and then stopping (makes Basmalah sound like the final ayah of Surah 1).',
            },
            {
              primaryEn: 'Between Al-Anfal and At-Tawbah (no Basmalah): three faces — Waqf (stop with breath), Sakt (brief breathless pause), or Wasl (continuous flow with Iqlab).',
            },
          ],
        },
        {
          type: 'bayt_spotlight',
          id: 'u1-l2-s2',
          title: 'Bayt 100: Qaloon\'s Code (ب) in Bab al-Basmalah',
          plainEnglishGuide:
            'Imam al-Shatibi opens the chapter of Basmalah by listing the Imams who separate surahs with Basmalah using the word بِسُنَّةٍ—where the letter ب stands directly for Qaloon!',
          baytIds: ['bayt_basmalah_100'],
          focusTip: 'Spot the Ramz: ب in بِسُنَّةٍ = Qaloon, ر = al-Kisa\'i, ن = \'Asim, د = Ibn Kathir.',
          glossaryIds: ['ramz-qaloon'],
        },
      ],
    },
    {
      id: 'u1-l3',
      unitId: 'unit-1',
      order: 3,
      title: 'Mim al-Jam\' (Sukun Primary [or Silah])',
      subtitle: 'Qaloon\'s signature hallmark: alternating between pure sukun and a resonant joined waw.',
      estimatedMinutes: 7,
      xpReward: 50,
      baytRange: 'Bayt 111',
      unlocksSrsCardIds: ['srs-u1-mim-jam', 'srs-u1-mim-hamzah', 'srs-u1-mim-waqf'],
      steps: [
        {
          type: 'concept',
          id: 'u1-l3-s1',
          eyebrow: 'Hallmark Rule #1',
          title: 'Understanding Mim al-Jam\' & Its Two Faces',
          summary:
            'Mim al-Jam\' is the final extra mim indicating masculine plurality in pronouns and verbs (لَهُمْ، عَلَيْهِمْ، أَنتُمْ، كُنتُمْ، يَأْمُرُكُمْ). Before any vowelled letter in continuous recitation (wasl), Qaloon has TWO authentic faces in al-Shatibiyyah.',
          analogy:
            'Think of Mim al-Jam\' as a two-gear transmission: Gear 1 (Primary) is crisp Sukun like Hafs; Gear 2 [in brackets] adds a flowing dammah + waw that carries you smoothly into the next word.',
          keyPoints: [
            {
              primaryEn: 'Before a normal vowelled letter (e.g., عَلَيْهِمْ غَيْرِ): Sukun is primary.',
              secondaryBracketEn: 'or: Silah — dammah + 2-count waw (عَلَيْهِمُۥ غَيْرِ)',
              footnoteIds: ['fn-mim-jam-ghunnah'],
            },
            {
              primaryEn: 'Before hamzat qat\' (e.g., عَلَيْهِمْ ءَأَنذَرْتَهُمْ): Sukun is primary.',
              secondaryBracketEn: 'or: Silah treated as Madd Munfasil — 2 counts (on Qasr) or 4 counts (on Tawassut)',
            },
            {
              primaryEn: 'Before a sakin / hamzat al-wasl (لَهُمُ الْبُشْرَىٰ): plain short dammah with NO waw—never Silah.',
            },
            {
              primaryEn: 'When pausing (Waqf): ALWAYS pure sukun (عَلَيْهِمْ), never Silah and never rawm or ishmam.',
            },
            {
              primaryEn: 'Important Tajwid consequence: when reading Silah before م or ب (e.g. لَهُم مَّغْفِرَةٌ / تَرْمِيهِم بِحِجَارَةٍ), Idgham Shafawi and Ikhfa\' Shafawi disappear because the mim is now vowelled!',
              footnoteIds: ['fn-mim-jam-ghunnah'],
            },
          ],
          glossaryIds: ['mim-al-jam', 'muqaddam-ada'],
        },
        {
          type: 'hafs_compare',
          id: 'u1-l3-s2',
          title: 'Hafs vs. Qaloon on Mim al-Jam\'',
          ayahRef: 'Al-Fatihah 1:7 & Al-Baqarah 2:6',
          intro: 'Compare Qaloon\'s primary Sukun and secondary [Silah] face against Hafs across both consonant-initial and hamzah-initial follow-ups.',
          hafsBaseline: {
            arabic: 'عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ | سَوَاءٌ عَلَيْهِمْ ءَأَنذَرْتَهُمْ',
            transliteration: '\'Alayhim ghayri ... \'alayhim a-andhartahum',
            explanation: 'Hafs reads Mim al-Jam\' exclusively with sukun in both positions.',
          },
          variants: [
            {
              label: 'Primary (Al-Muqaddam): Pure Sukun',
              badgeTone: 'emerald',
              arabic: 'عَلَيْهِمْ غَيْرِ | عَلَيْهِمْ ءَٰا۬نذَرْتَهُمْ',
              transliteration: '\'Alayhim ghayri | \'alayhim aa-[soft-a]ndhartahum',
              explanation: 'Identical to Hafs on the mim—Qaloon\'s foremost face in recitation.',
              readers: [{ name: 'Qaloon (Primary)', ramz: 'ب' }],
            },
            {
              label: 'Secondary [In Brackets]: Silah',
              badgeTone: 'amber',
              arabic: 'عَلَيْهِمُۥ غَيْرِ (٢) | عَلَيْهِمُۥ ءَٰا۬نذَرْتَهُمْ (٢ أو ٤)',
              transliteration: '\'Alayhimu ghayri | \'alayhimu aa-[soft-a]ndhartahum',
              explanation: '2-count waw before normal letters; 2 or 4 counts before hamzat qat\' (matching your active Madd Munfasil).',
              secondaryBracketEn: 'silah before hamzah = Madd Munfasil',
              footnoteIds: ['fn-mim-jam-ghunnah'],
              readers: [{ name: 'Qaloon (Secondary)', ramz: 'ب' }],
            },
          ],
          glossaryIds: ['mim-al-jam'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u1-l3-s3',
          title: 'Bayt 111: Qaloon\'s Khulf on Mim al-Jam\'',
          plainEnglishGuide:
            'In Surah Umm al-Quran (Al-Fatihah), Imam al-Shatibi pairs Ibn Kathir (د) with Qaloon (ب, explicitly noting "bi-khulfihi" = with two faces) for Silat Mim al-Jam\'.',
          baytIds: ['bayt_fatihah_111'],
          focusTip: 'Remember: Ibn Kathir ALWAYS reads Silah (1 face); Qaloon has TWO faces (Sukun primary, Silah secondary).',
          glossaryIds: ['mim-al-jam', 'khulf'],
        },
        {
          type: 'reading_challenge',
          id: 'u1-l3-s4',
          prompt: 'If you choose Qaloon\'s secondary face of Silah while reciting تَرْمِيهِم بِحِجَارَةٍ [Al-Fil 105:4], what happens to Ikhfa\' Shafawi?',
          ayahRef: 'Al-Fil 105:4',
          wordAr: 'تَرْمِيهِمُۥ بِحِجَارَةٍ',
          hafsNote: 'In Hafs, mim sakinah + ba\' produces a 2-count nasalized Ikhfa\' Shafawi.',
          options: [
            { id: 'a', label: 'Ikhfa\' Shafawi disappears — read a crisp 2-count waw then ba\'', arabic: 'تَرْمِيهِمُۥ بِحِجَارَةٍ' },
            { id: 'b', label: 'Keep Ikhfa\' Shafawi and add a waw simultaneously' },
            { id: 'c', label: 'Merge the mim into the ba\' with a shaddah' },
          ],
          correctOptionId: 'a',
          explanation: 'Ikhfa\' Shafawi only occurs on a SAKIN mim. Once Silah vowels the mim with dammah + waw, there is no ghunnah or ikhfa\'—just a clean 2-count madd waw.',
          footnoteIds: ['fn-mim-jam-ghunnah'],
        },
      ],
    },
  ],
  masteryQuiz: [
    {
      id: 'u1-q1',
      kind: 'usul',
      prompt: 'Which pattern between two sequential surahs is strictly FORBIDDEN in Qaloon (as in Hafs)?',
      options: [
        { id: 'a', label: 'Joining the end of Surah 1 to the Basmalah and then stopping before Surah 2' },
        { id: 'b', label: 'Stopping after Surah 1, stopping after Basmalah, then starting Surah 2' },
        { id: 'c', label: 'Joining the end of Surah 1, Basmalah, and start of Surah 2 in one breath' },
      ],
      correctOptionId: 'a',
      explanation: 'Stopping after attaching Basmalah to the end of Surah 1 falsely makes the Basmalah sound like the closing verse of the prior surah.',
    },
    {
      id: 'u1-q2',
      kind: 'reading',
      prompt: 'What happens to Mim al-Jam\' in عَلَيْهِمْ when you pause (Waqf) on it while reciting on Qaloon\'s Silah face?',
      arabicContext: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',
      ayahRef: 'Al-Fatihah 1:7',
      options: [
        { id: 'a', label: 'It always reverts to pure sukun (عَلَيْهِمْ) with no waw, rawm, or ishmam' },
        { id: 'b', label: 'You hold the 2-count waw at the pause' },
        { id: 'c', label: 'You pause with a short dammah' },
      ],
      correctOptionId: 'a',
      explanation: 'Silah of Mim al-Jam\' applies strictly in continuous recitation (wasl). Upon stopping, it is always pure sukun.',
      footnoteIds: ['fn-mim-jam-ghunnah'],
    },
    {
      id: 'u1-q3',
      kind: 'tahrir',
      prompt: 'You are reciting with Qaloon\'s Tawassut (4 counts) on Madd Munfasil and choose Silah on يَأْمُرُكُمْ أَن [2:67]. How long must you hold the waw?',
      arabicContext: 'إِنَّ اللَّهَ يَأْمُرُكُمُٓۥ أَن تَذْبَحُوا',
      ayahRef: 'Al-Baqarah 2:67',
      options: [
        { id: 'a', label: '4 counts (matching your active Madd Munfasil)' },
        { id: 'b', label: '2 counts only' },
        { id: 'c', label: '6 counts (Ishba\')' },
      ],
      correctOptionId: 'a',
      explanation: 'Before a hamzat qat\', Silah of Mim al-Jam\' becomes a Madd Munfasil and must match your active Munfasil length (2 with 2, or 4 with 4).',
    },
    {
      id: 'u1-q4',
      kind: 'usul',
      prompt: 'In Tariq al-Shatibiyyah, what is the status of whispering (Ikhfa\') the Isti\'adhah?',
      options: [
        { id: 'a', label: 'Narrated from Nafi\' via al-Musayyibi, NOT Qaloon; Qaloon recites audibly (Jahr)' },
        { id: 'b', label: 'Obligatory for Qaloon in every recitation' },
        { id: 'c', label: 'Narrated exclusively from Warsh' },
      ],
      correctOptionId: 'a',
      explanation: 'Al-Qasim and Abu Shamah clarify that Ikhfa\' of Isti\'adhah comes via al-Musayyibi, whereas Qaloon recites audibly like the majority.',
      footnoteIds: ['fn-istiadhah-ikhfa'],
    },
  ],
};
