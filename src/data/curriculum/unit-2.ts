import type { CourseUnit } from '@/types/qaloon';

export const UNIT_2: CourseUnit = {
  id: 'unit-2',
  order: 2,
  title: 'Madd, Qasr & the Word أَنَا',
  titleAr: 'المد والقصر وأحكام لفظ ﴿أَنَاْ﴾',
  subtitle: 'Master Qaloon\'s 2/4 Munfasil rhythm, strict 4-count Muttasil, and the famous rules of أَنَا before hamzah.',
  scopeBadge: 'Core Rhythm Part 2',
  estimatedMinutes: 18,
  colorTone: 'amber',
  lessons: [
    {
      id: 'u2-l1',
      unitId: 'unit-2',
      order: 1,
      title: 'Madd Munfasil (2 Primary [or 4]) & Muttasil (4)',
      subtitle: 'Visualizing Qaloon\'s harakat bars side-by-side with Hafs and Warsh.',
      estimatedMinutes: 6,
      xpReward: 45,
      baytRange: 'Bayt 169',
      unlocksSrsCardIds: ['srs-u2-munfasil', 'srs-u2-muttasil'],
      steps: [
        {
          type: 'visual_rule',
          id: 'u2-l1-s1',
          title: 'Harakat Bar Chart: Qaloon\'s Madd Durations',
          subtitle: 'Notice how clean and balanced Qaloon\'s durations are in Tariq al-Shatibiyyah (never 5 counts, never 6 counts on Muttasil/Munfasil/Badal).',
          kind: 'harakat_bars',
          harakatBars: [
            { label: 'Madd Munfasil — Primary (Qasr)', counts: 2, readers: 'Qaloon (Al-Muqaddam)', note: 'Foremost face (بِمَا أُنزِلَ)' },
            { label: 'Madd Munfasil — Secondary [Brackets]', counts: 4, readers: 'Qaloon [Tawassut]', note: 'Valid 2nd face (بِمَآ أُنزِلَ)' },
            { label: 'Madd Muttasil — Single Face', counts: 4, readers: 'Qaloon (Strict Tawassut)', note: 'السَّمَاءِ / النَّبِيٓءُ — always 4' },
            { label: 'Madd al-Badal — Single Face', counts: 2, readers: 'Qaloon (Qasr only)', note: 'ءَامَنُوا — unlike Warsh (2/4/6)' },
            { label: 'Madd Lazim — Unanimous', counts: 6, readers: 'Qaloon & All Imams', note: 'الضَّالِّينَ / وَمَحْيَآيْ' },
          ],
          glossaryIds: ['madd-munfasil', 'madd-muttasil'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u2-l1-s2',
          title: 'Bayt 169: "Baddirhu Taliban bi-Khulfihima"',
          plainEnglishGuide:
            'In Bayt 169, Imam al-Shatibi awards Qasr (2 counts) of Madd Munfasil to Qaloon (ب in بَادِرْهُ) and al-Duri \'an Abi \'Amr (ط in طَالِبًا) WITH KHULF ("bi-khulfihima")—meaning both 2 counts and 4 counts are authentic.',
          baytIds: ['bayt_madd_169'],
          focusTip: 'When you pair Madd Munfasil (2 or 4) with Mim al-Jam\' (Sukun or Silah), you get Qaloon\'s classic 4 core modes—starting with Qasr + Sukun (al-muqaddam)!',
          glossaryIds: ['madd-munfasil', 'muqaddam-ada'],
        },
        {
          type: 'tahrir_check',
          id: 'u2-l1-s3',
          prompt: 'Which of the following combinations of Madd Munfasil + Mim al-Jam\' is Qaloon\'s foremost face (al-muqaddam fi al-ada\')?',
          ayahAr: 'وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ ... وَبِالْآخِرَةِ هُمْ يُوقِنُونَ',
          ayahRef: 'Al-Baqarah 2:4',
          options: [
            { id: 'a', label: 'Qasr (2) on Munfasil + Sukun on Mim al-Jam\'', sublabel: 'قصر المنفصل مع سكون ميم الجمع' },
            { id: 'b', label: 'Ishba\' (6) on Munfasil + Silah on Mim al-Jam\'', sublabel: 'Not in Qaloon' },
            { id: 'c', label: '5 counts on Munfasil + Sukun on Mim', sublabel: 'Not in Qaloon' },
          ],
          correctOptionId: 'a',
          explanation: 'Qasr (2) + Sukun is Face #1 (al-muqaddam). The other three valid modes are: (2) Qasr + Silah, (3) Tawassut + Sukun, (4) Tawassut + Silah.',
          footnoteIds: ['fn-munfasil-priority'],
        },
      ],
    },
    {
      id: 'u2-l2',
      unitId: 'unit-2',
      order: 2,
      title: 'Badal, Lin, \'Ayn & Secondary Madds',
      subtitle: 'Knowing where Qaloon matches Hafs and where he differs from his fellow Madinan transmitter Warsh.',
      estimatedMinutes: 5,
      xpReward: 40,
      baytRange: 'Bayt 174',
      unlocksSrsCardIds: ['srs-u2-badal-lin'],
      steps: [
        {
          type: 'concept',
          id: 'u2-l2-s1',
          eyebrow: 'Qaloon vs. Warsh',
          title: 'Clean 2-Count Badal & Zero Extra Lin Before Hamzah',
          summary:
            'Many learners familiar with Imam Nafi\' through Warsh assume Qaloon also lengthens Madd al-Badal (ءَامَنُوا) or Madd al-Lin before hamzah (شَيْءٍ). In fact, Qaloon keeps BOTH short!',
          keyPoints: [
            {
              primaryEn: 'Madd al-Badal (ءَامَنُوا، أُوتُوا، إِيمَانًا): strictly 2 counts (Qasr) — identical to Hafs.',
            },
            {
              primaryEn: 'Lin Mahmuz (شَيْءٍ، السَّوْءِ، سَوْءَاتِ): no extra madd in wasl — identical to Hafs.',
            },
            {
              primaryEn: 'The letter عٓ in Maryam 19:1 (كٓهيعٓصٓ) and Ash-Shura 42:2 (عٓسٓقٓ): Ishba\' (6 counts — primary) [or Tawassut (4 counts)], identical to Hafs.',
            },
            {
              primaryEn: 'Madd \'Arid lis-Sukun & Madd al-Lin on Waqf: 2, 4, or 6 counts (subject to strength hierarchy when preceded by a 4-count Muttasil).',
            },
          ],
          glossaryIds: ['madd-muttasil'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u2-l2-s2',
          title: 'Bayt 174: Why Warsh\'s Badal Rules Do Not Apply to Qaloon',
          plainEnglishGuide:
            'Notice how Imam al-Shatibi explicitly assigns 2/4/6 Badal exclusively to Warsh (ج) and discusses Warsh\'s exceptions—leaving Qaloon (ب) firmly on pure 2-count Qasr.',
          baytIds: ['bayt_madd_badal_174'],
          focusTip: 'Keep Qaloon (ب) and Warsh (ج) distinct: they share Imam Nafi\' (أ), yet diverge sharply on Badal, Lin, Munfasil, and Naql.',
        },
      ],
    },
    {
      id: 'u2-l3',
      unitId: 'unit-2',
      order: 3,
      title: 'The Word أَنَا Before Hamzah & Qaloon\'s Tafarrud',
      subtitle: 'When to pronounce the alif of أَنَا in continuous recitation—and Qaloon\'s unique khulf before kasrah hamzah.',
      estimatedMinutes: 7,
      xpReward: 50,
      baytRange: 'Bayt 521',
      unlocksSrsCardIds: ['srs-u2-ana-fath-damm', 'srs-u2-ana-kasr'],
      steps: [
        {
          type: 'concept',
          id: 'u2-l3-s1',
          eyebrow: 'Signature Madinan Rule',
          title: 'Three Cases of أَنَا in Continuous Recitation (Wasl)',
          summary:
            'In Hafs, the alif of أَنَا ("I") is ALWAYS silent in wasl and only pronounced when stopping. In Qaloon, whenever أَنَا is followed by a hamzat qat\', that alif comes alive!',
          keyPoints: [
            {
              primaryEn: '1. Before OPEN hamzah (أَ) or DAMMAH hamzah (أُ) — e.g., وَأَنَا أَوَّلُ [6:163], أَنَا أُحْيِي [2:258]: ALWAYS affirm the alif as Madd Munfasil (2 counts primary [or 4 counts]).',
              secondaryBracketEn: 'or: 4 counts (when reciting on Tawassut)',
            },
            {
              primaryEn: '2. Before KASRAH hamzah (إِ) — e.g., إِنْ أَنَا إِلَّا نَذِيرٌ [7:188, 26:115, 46:9]: Qaloon\'s unique Tafarrud! TWO faces: affirm the alif as Madd Munfasil (2 primary [or 4]), OR drop the alif like Hafs.',
              secondaryBracketEn: 'or: drop alif in wasl like Hafs (and 4 counts when on Tawassut)',
              footnoteIds: ['fn-ana-kasrah'],
            },
            {
              primaryEn: '3. Before any NON-hamzah letter (أَنَا خَيْرٌ مِّنْهُ) or hamzat al-wasl: drop the alif in wasl, affirm on waqf — identical to Hafs.',
            },
            {
              primaryEn: 'Related alif-ending words in Qaloon: الظُّنُونَا [33:10], الرَّسُولَا [33:66], and السَّبِيلَا [33:67] affirm the alif in BOTH wasl and waqf; سَلَاسِلًا [76:4] and قَوَارِيرًا [76:15 & 76:16] are read with tanwin al-fath in wasl (alif on waqf); لَٰكِنَّا [18:38] drops the alif in wasl like Hafs.',
            },
          ],
          glossaryIds: ['tafarrud', 'madd-munfasil'],
        },
        {
          type: 'hafs_compare',
          id: 'u2-l3-s2',
          title: 'Hafs vs. Qaloon on أَنَا Across All Three Contexts',
          ayahRef: '2:258, 7:188 & 7:12',
          intro: 'See how the vowel of the following hamzah determines whether affirming the alif is mandatory or optional (with khulf).',
          hafsBaseline: {
            arabic: 'أَنَا أُحْيِي | إِنْ أَنَا إِلَّا | أَنَا خَيْرٌ',
            transliteration: 'Ana uhyi | in ana illa | ana khayrun (alif dropped in all 3)',
            explanation: 'Hafs always drops the alif of أَنَا in wasl regardless of what follows.',
          },
          variants: [
            {
              label: 'Before أَ / أُ: Always Affirmed (Munfasil)',
              badgeTone: 'emerald',
              arabic: 'أَنَا أُحْيِي (٢) [أَنَآ أُحْيِي (٤)]',
              transliteration: 'Anaa uhyi (2 counts primary [or 4])',
              explanation: 'Shared by both Qaloon and Warsh (Imam Nafi\' as a whole).',
              readers: [{ name: 'Imam Nafi\'', ramz: 'أ' }],
            },
            {
              label: 'Before إِ: Affirm Primary [or Drop Like Hafs]',
              badgeTone: 'amber',
              arabic: 'إِنْ أَنَا إِلَّا (٢) [أو ٤ / أو بحذف الألف]',
              transliteration: 'In anaa illa [or in ana illa]',
              explanation: 'Qaloon\'s exclusive Tafarrud among the Seven! Affirming (matching Munfasil) is primary per Damrah; dropping like Hafs is valid.',
              secondaryBracketEn: 'or: drop the alif in wasl like Hafs',
              footnoteIds: ['fn-ana-kasrah'],
              readers: [{ name: 'Qaloon Alone', ramz: 'ب' }],
            },
          ],
          glossaryIds: ['tafarrud'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u2-l3-s3',
          title: 'Bayt 521: Affirming the Alif of أَنَا in Surah al-Baqarah',
          plainEnglishGuide:
            'In Surah al-Baqarah (at 2:258, أَنَا أُحْيِي), Imam al-Shatibi codifies Imam Nafi\'s rule for affirming the alif before open/dammah hamzah and notes Qaloon\'s special khulf before kasrah hamzah.',
          baytIds: ['bayt_baqarah_521'],
          focusTip: 'Remember the Tahrir: if you affirm the alif of أَنَا إِلَّا in an ayah containing another Munfasil (like 46:9), its duration MUST match that Munfasil (2 with 2, or 4 with 4).',
        },
      ],
    },
  ],
  masteryQuiz: [
    {
      id: 'u2-q1',
      kind: 'usul',
      prompt: 'What is Qaloon\'s single duration for Madd Muttasil (e.g. السَّمَاءِ, النَّبِيٓءُ) via Tariq al-Shatibiyyah?',
      options: [
        { id: 'a', label: 'Strictly 4 counts (Tawassut)' },
        { id: 'b', label: '4 or 5 counts (like Hafs)' },
        { id: 'c', label: '6 counts (like Warsh)' },
      ],
      correctOptionId: 'a',
      explanation: 'In Tariq al-Shatibiyyah, Qaloon reads Madd Muttasil strictly with Tawassut (4 counts).',
    },
    {
      id: 'u2-q2',
      kind: 'reading',
      prompt: 'How does Qaloon recite قَالَ أَنَا أُحْيِي وَأُمِيتُ [Al-Baqarah 2:258] in wasl?',
      arabicContext: 'قَالَ أَنَا أُحْيِي وَأُمِيتُ',
      ayahRef: 'Al-Baqarah 2:258',
      options: [
        { id: 'a', label: 'Affirms the alif as Madd Munfasil (2 counts primary [or 4 counts])' },
        { id: 'b', label: 'Drops the alif in wasl like Hafs' },
        { id: 'c', label: 'Holds it for 6 counts' },
      ],
      correctOptionId: 'a',
      explanation: 'Before a dammah (أُ) or open (أَ) hamzat qat\', Imam Nafi\' always affirms the alif of أَنَا as Madd Munfasil.',
    },
    {
      id: 'u2-q3',
      kind: 'tahrir',
      prompt: 'In Al-Ahqaf 46:9 (وَمَا أَدْرِي ... وَمَا أَنَا إِلَّا نَذِيرٌ), if you recite وَمَا أَدْرِي with Qasr (2 counts), which face on أَنَا إِلَّا is FORBIDDEN?',
      arabicContext: 'وَمَا أَدْرِي ... وَمَا أَنَا إِلَّا نَذِيرٌ',
      ayahRef: 'Al-Ahqaf 46:9',
      options: [
        { id: 'a', label: 'Affirming the alif of أَنَا with Tawassut (4 counts)' },
        { id: 'b', label: 'Affirming the alif of أَنَا with Qasr (2 counts)' },
        { id: 'c', label: 'Dropping the alif of أَنَا like Hafs' },
      ],
      correctOptionId: 'a',
      explanation: 'When affirmed before hamzah, أَنَا IS a Madd Munfasil and must match the ayah\'s active Munfasil length (2 with 2). Dropping it is valid on either length.',
      footnoteIds: ['fn-ana-kasrah'],
    },
  ],
};
