import type { CourseUnit } from '@/types/qaloon';

export const UNIT_6: CourseUnit = {
  id: 'unit-6',
  order: 6,
  title: 'Naql, Idgham, Sakt, Imalah & Iltiqa\' al-Sakinayn',
  titleAr: 'النقل والإدغام والسكت والإمالة والتقاء الساكنين',
  subtitle: 'Three Naql words, zero Hafs sakts, Qaloon\'s sole Major Imalah (ه۪ارٍ), optional Taqlil on التَّوْرَاةَ, and dammah on consecutive sakins.',
  scopeBadge: 'Sound Shifts & Shading',
  estimatedMinutes: 20,
  colorTone: 'teal',
  lessons: [
    {
      id: 'u6-l1',
      unitId: 'unit-6',
      order: 1,
      title: 'Three Naql Words, Idgham Differences & Zero Hafs Sakts',
      subtitle: 'Exactly 3 Naql words, smooth merges in اتَّخَذتُّ & وَيُعَذِّب مَّن, and dropping all 4 of Hafs\'s obligatory sakts.',
      estimatedMinutes: 7,
      xpReward: 50,
      baytRange: 'Bayt 229, 234, 284–285, 830–831',
      unlocksSrsCardIds: ['srs-u6-naql-3', 'srs-u6-idgham-sakt'],
      steps: [
        {
          type: 'concept',
          id: 'u6-l1-s1',
          eyebrow: 'Strict Three-Word Naql',
          title: 'Naql in Qaloon (Strictly Three Words Only)',
          summary:
            'Unlike Warsh (who transfers hamzah vowels onto almost every preceding sakin consonant), Qaloon restricts Naql strictly to THREE words in the entire Quran.',
          keyPoints: [
            {
              primaryEn: '1. رِدْءًا → رِدًا [Al-Qasas 28:34]: transfer the hamzah\'s fathah to the dal and drop the hamzah (ridaa on waqf; ridan in wasl).',
            },
            {
              primaryEn: '2. ءَالْـَٔانَ [Yunus 10:51, 91]: transfer the hamzah\'s fathah to the lam → 3 faces in wasl (6-count Ibdal primary [or 2-count Ibdal / Tasheel]).',
              secondaryBracketEn: 'or: 2-count Ibdal, or Tasheel without Idkhal',
              footnoteIds: ['fn-alan-faces'],
            },
            {
              primaryEn: '3. عَادًا الْأُولَىٰ [An-Najm 53:50]: transfer dammah to lam, merge tanwin into lam, and turn waw into sakin hamzah (عَادٗا ٱلُّاؤْلَىٰ). On starting (Ibtida\') at الْأُولَىٰ: primary = الْأُولَىٰ like Hafs.',
              secondaryBracketEn: 'Ibtida\': or الُؤْلَىٰ, or لُؤْلَىٰ',
              footnoteIds: ['fn-adan-alula'],
            },
          ],
          glossaryIds: ['naql'],
        },
        {
          type: 'concept',
          id: 'u6-l1-s2',
          eyebrow: 'Idgham & Sakt',
          title: 'Qaloon\'s Idgham Merges & Removing All Four Hafs Sakts',
          summary:
            'Qaloon matches Hafs in Izhar of إِذْ, قَدْ, تَاء التأنيث, هَلْ/بَلْ, يسٓ وَالْقُرْآنِ, and نٓ وَالْقَلَمِ—differing only in four Idgham sites and removing Hafs\'s four obligatory breathless pauses.',
          keyPoints: [
            {
              primaryEn: 'Obligatory Idgham: اتَّخَذتُّ / أَخَذتُّمُ (dhal → ta\' everywhere) and وَيُعَذِّب مَّن يَشَاءُ [Al-Baqarah 2:284 — jussive ba\' merged into mim].',
            },
            {
              primaryEn: 'Khulf (Two Faces): ارْكَب مَّعَنَا [Hud 11:42] and يَلْهَث ذَّٰلِكَ [Al-A\'raf 7:176] — Idgham is primary.',
              secondaryBracketEn: 'or: Izhar (clear articulation)',
            },
            {
              primaryEn: 'Zero Hafs Sakts: Qaloon recites عِوَجًا قَيِّمًا [18:1–2], مَرْقَدِنَا هَٰذَا [36:52], مَن رَّاقٍ [75:27], and بَل رَّانَ [83:14] continuously (Idraj) with normal Ikhfa\'/Idgham—NO sakt!',
            },
            {
              primaryEn: 'Permitted Sakt Retained: مَالِيَهْۜ هَلَكَ [Al-Haqqah 69:28–29] — Sakt (primary) [or complete Idgham of ha\' into ha\'], identical to Hafs.',
              secondaryBracketEn: 'or: complete Idgham (مَالِيَه هَّلَكَ)',
            },
          ],
          glossaryIds: ['idgham-saghir', 'sakt-idraj'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u6-l1-s3',
          title: 'Bayt 234, 284–285 & 830–831: رِدًا, Idgham & Hafs\'s Four Sakts',
          plainEnglishGuide:
            'See how Hirz al-Amani codifies رِدًا (234), Qaloon\'s khulf in ارْكَب مَّعَنَا / يَلْهَث ذَّٰلِكَ (284), his obligatory Idgham in وَيُعَذِّب مَّن (285), and isolates the 4 sakts strictly to Hafs (830–831).',
          baytIds: ['bayt_naql_234', 'bayt_huroof_284', 'bayt_huroof_285', 'bayt_kahf_830', 'bayt_kahf_831'],
          focusTip: 'Notice why Hafs reciters often stumble on مَن رَّاقٍ and بَل رَّانَ in Qaloon: let go of the sakt and merge cleanly into a doubled ra\'!',
        },
      ],
    },
    {
      id: 'u6-l2',
      unitId: 'unit-6',
      order: 2,
      title: 'Imalah (ه۪ارٍ Only), Taqlil (التَّوْرَاةَ) & كٓهيعٓصٓ',
      subtitle: 'One word of Major Imalah, one word with optional Taqlil, pure Fath on مُجْرَىٰهَا, and the كٓهيعٓصٓ scholarly footnote.',
      estimatedMinutes: 7,
      xpReward: 50,
      baytRange: 'Bayt 546 & 757',
      unlocksSrsCardIds: ['srs-u6-imalah-har', 'srs-u6-tawrah-fath-taqlil'],
      steps: [
        {
          type: 'visual_rule',
          id: 'u6-l2-s1',
          title: 'The Vowel Shading Spectrum in Riwayat Qaloon',
          subtitle: 'Unlike Warsh or al-Kisa\'i, Qaloon is a crystal-clear pure-Fath recitation with only ONE Major Imalah and ONE optional Taqlil.',
          kind: 'vowel_spectrum',
          spectrumExample: {
            wordAr: 'التَّوْرَىٰةَ  ←  التَّوْر۪ىٰةَ  ←  جُرُفٍ ه۪ارٍ',
            fathLabel: 'Pure Fath (Default everywhere + التَّوْرَاةَ primary + مُجْرَىٰهَا)',
            taqlilLabel: 'Taqlil — Midpoint [Secondary bracket face ONLY on التَّوْرَاةَ]',
            imalahLabel: 'Major Imalah — ONLY 1 word in the entire Quran: ه۪ارٍ [9:109]',
            readersNote:
              'Note on كٓهيعٓصٓ [Maryam 19:1]: Damrah & Siddiq assign pure Fath only in Tariq al-Shatibiyyah (al-Taysir); Dr. Al-Qasim\'s Taqlil note is documented in our scholarly footnote.',
          },
          glossaryIds: ['imalah-kubra', 'taqlil'],
        },
        {
          type: 'concept',
          id: 'u6-l2-s2',
          eyebrow: 'Exact Inventory',
          title: 'Every Imalah & Taqlil Rule in Qaloon (Complete in 4 Points)',
          summary: 'You can memorize Qaloon\'s entire Bab al-Imalah in under two minutes.',
          keyPoints: [
            {
              primaryEn: '1. ه۪ارٍ [At-Tawbah 9:109]: Qaloon\'s ONLY Major Imalah (Imalah Kubra) in the Quran! On pausing, the ra\' is also read lightly (tarqiq).',
              footnoteIds: ['fn-har-imalah'],
            },
            {
              primaryEn: '2. التَّوْرَاةَ (all 18 places in the Quran): Pure Fath is primary (al-muqaddam).',
              secondaryBracketEn: 'or: Taqlil (التَّوْر۪ىٰةَ — subject to the 5-face Shatibiyyah Tahrir)',
              footnoteIds: ['fn-tawrah-tahrir'],
            },
            {
              primaryEn: '3. مُجْرَىٰهَا [Hud 11:41]: Dammah on the mim and pure Fath on the ra\' (NO Imalah, unlike Hafs\'s مَجْر۪ىٰهَا).',
            },
            {
              primaryEn: '4. كٓهيعٓصٓ [Maryam 19:1] & all other Muqatta\'at (الر، حم، طه): Pure Fath in Tariq al-Shatibiyyah (following al-Taysir, Damrah & Siddiq).',
              footnoteIds: ['fn-kehyaas-taysir'],
            },
          ],
          glossaryIds: ['imalah-kubra', 'taqlil'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u6-l2-s3',
          title: 'Bayt 546 & 757: التَّوْرَاةَ and مُجْرَىٰهَا',
          plainEnglishGuide:
            'Bayt 546 establishes Qaloon\'s two faces (Fath and Taqlil) on التَّوْرَاةَ, while Bayt 757 establishes dammah on the mim and pure Fath on مُجْرَىٰهَا [11:41].',
          baytIds: ['bayt_imran_546', 'bayt_hud_757'],
          focusTip: 'Qaloon\'s Ra\'at (heavy/light ر) and Lamat match Hafs completely—except that pausing on ه۪ارٍ [9:109] makes its ra\' light, and فِرْقٍ [26:63] allows tarqiq [or tafkhim] like Hafs.',
        },
      ],
    },
    {
      id: 'u6-l3',
      unitId: 'unit-6',
      order: 3,
      title: 'Dammah on Iltiqa\' al-Sakinayn (Consecutive Sakins)',
      subtitle: 'Replacing Hafs\'s kasrah with harmonious dammah before verbs with a permanent 3rd-letter dammah.',
      estimatedMinutes: 6,
      xpReward: 45,
      baytRange: 'Bayt 495–496',
      unlocksSrsCardIds: ['srs-u6-iltiqa-damm'],
      steps: [
        {
          type: 'concept',
          id: 'u6-l3-s1',
          eyebrow: 'Vowel Harmony Rule',
          title: 'When Two Sakins Collide: Hafs\'s Kasrah vs. Qaloon\'s Dammah',
          summary:
            'When a word ending in a sakin consonant (or tanwin!) meets a verb beginning with hamzat al-wasl whose 3rd letter carries a PERMANENT (lazim) dammah, Hafs bridges the gap with kasrah—whereas Qaloon bridges it with a smooth DAMMAH!',
          keyPoints: [
            {
              primaryEn: 'Consonant endings: فَمَنُ اضْطُرَّ [2:173], قُلُ ادْعُوا [17:56], أَوُ انقُصْ [73:3], وَلَقَدُ اسْتُهْزِئَ [6:10], وَقَالَتُ اخْرُجْ [12:31], أَنُ اعْبُدُوا [71:3].',
            },
            {
              primaryEn: 'Tanwin endings too! The silent nun of tanwin takes DAMMAH: مَحْظُورَنُ انظُرْ [17:20–21], خَبِيثَةِنُ اجْتُثَّتْ [14:26], عُيُونِنُ ادْخُلُوهَا [15:45–46], and رَحْمَةً مِّن رَّبِّهِ → عَادَنُ اقْتُلُوا (any tanwin before a permanent 3rd-letter dammah).',
            },
            {
              primaryEn: 'Crucial check: ONLY when the 3rd-letter dammah is PERMANENT (lazim). If the dammah is temporary (like أَنِ امْشُوا [38:6], أَوِ ابْنُوا [37:97], فَمَنِ اشْتَرَىٰ), Qaloon keeps KASRAH like Hafs!',
            },
          ],
          glossaryIds: ['iltiqa-sakinayn'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u6-l3-s2',
          title: 'Bayt 495–496: فَمَنُ اضْطُرَّ and the Universal Dammah Rule',
          plainEnglishGuide:
            'In Surah al-Baqarah (2:173), Imam al-Shatibi lays out this entire rule in two crisp verses with memorable Quranic examples.',
          baytIds: ['bayt_baqarah_495', 'bayt_baqarah_496'],
          focusTip: 'Quick test for permanent dammah: drop the prefix and command a single person ("ud\'u", "ukhruj", "unzur")—if the 3rd letter still has dammah, Qaloon uses dammah! ("imshi" has kasrah, so أَنِ امْشُوا stays kasrah!)',
        },
      ],
    },
  ],
  masteryQuiz: [
    {
      id: 'u6-q1',
      kind: 'usul',
      prompt: 'Which set lists ALL THREE words where Qaloon applies Naql in the entire Quran?',
      options: [
        { id: 'a', label: 'رِدًا [28:34], ءَالْـَٔانَ [10:51, 91], and عَادٗا ٱلُّاؤْلَىٰ [53:50]' },
        { id: 'b', label: 'Every sakin letter before hamzah (like Warsh)' },
        { id: 'c', label: 'مَن رَّاقٍ, بَل رَّانَ, and عِوَجًا' },
      ],
      correctOptionId: 'a',
      explanation: 'Unlike Warsh\'s universal Naql, Qaloon restricts Naql strictly to these three words.',
    },
    {
      id: 'u6-q2',
      kind: 'reading',
      prompt: 'How does Qaloon recite وَقَالَ ارْكَبُوا فِيهَا بِسْمِ اللَّهِ مَجْر۪ىٰهَا [Hud 11:41]?',
      arabicContext: 'بِسْمِ اللَّهِ مُجْرَىٰهَا وَمُرْسَاهَا',
      ayahRef: 'Hud 11:41',
      options: [
        { id: 'a', label: 'مُجْرَىٰهَا — dammah on the mim and pure Fath (NO Imalah)' },
        { id: 'b', label: 'مَجْر۪ىٰهَا — Major Imalah like Hafs' },
        { id: 'c', label: 'مُجْر۪ىٰهَا — dammah with Taqlil' },
      ],
      correctOptionId: 'a',
      explanation: 'Qaloon\'s ONLY Major Imalah in the Quran is ه۪ارٍ [9:109]; in 11:41 he reads مُجْرَىٰهَا with dammah on the mim and pure Fath.',
      footnoteIds: ['fn-har-imalah'],
    },
    {
      id: 'u6-q3',
      kind: 'reading',
      prompt: 'Why does Qaloon keep KASRAH in أَنِ امْشُوا [Sad 38:6] instead of switching to dammah?',
      arabicContext: 'وَانطَلَقَ الْمَلَأُ مِنْهُمْ أَنِ امْشُوا',
      ayahRef: 'Sad 38:6',
      options: [
        { id: 'a', label: 'Because the dammah on the shin of امْشُوا is temporary (singular is امْشِ with kasrah), not permanent' },
        { id: 'b', label: 'Because Qaloon never uses dammah on Iltiqa\' al-Sakinayn' },
        { id: 'c', label: 'Because امْشُوا begins with hamzat qat\'' },
      ],
      correctOptionId: 'a',
      explanation: 'Qaloon\'s dammah rule requires a PERMANENT 3rd-letter dammah (ud\'u, ukhruj, idturra). Temporary plural dammahs (امْشُوا، ابْنُوا، اقْضُوا) keep kasrah.',
    },
    {
      id: 'u6-q4',
      kind: 'reading',
      prompt: 'What are Qaloon\'s two faces in ارْكَب مَّعَنَا [Hud 11:42] and يَلْهَث ذَّٰلِكَ [Al-A\'raf 7:176]?',
      options: [
        { id: 'a', label: 'Idgham (primary) [or Izhar (secondary)]' },
        { id: 'b', label: 'Izhar exclusively' },
        { id: 'c', label: 'Sakt between the two words' },
      ],
      correctOptionId: 'a',
      explanation: 'In Tariq al-Shatibiyyah, Qaloon has both Idgham (al-muqaddam) and Izhar in ارْكَب مَّعَنَا and يَلْهَث ذَّٰلِكَ.',
    },
  ],
};
