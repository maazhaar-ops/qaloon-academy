import type { SrsCardDefinition } from '@/types/qaloon';

export const SRS_SEED_CARDS: SrsCardDefinition[] = [
  // Unit 0: Biographies & Isnad (6)
  {
    id: 'srs-u0-nafi-bio',
    deck: 'biographies',
    frontTitle: 'Imam Nafi\' al-Madani — Dates & Origin',
    frontArabic: 'الإمام نافع بن عبد الرحمن المدني',
    frontPrompt: 'What were Imam Nafi\'s birth year, death year, origin, and famous kunyah?',
    backAnswer: 'Born ~70 AH (origin: Isfahan), died 169 AH in Madinah; kunyah: Abu Ruwaym.',
    backDetails:
      'Served as Imam of Al-Masjid an-Nabawi for 60+ years. Imam Malik called his recitation "Sunnah" (Qira\'atu Nafi\'in Sunnah).',
    baytRef: 'Bayt 12',
    unitId: 'unit-0',
  },
  {
    id: 'srs-u0-nafi-70',
    deck: 'biographies',
    frontTitle: 'Imam Nafi\'s Methodology & 70 Tabi\'in',
    frontArabic: 'قَرَأْتُ عَلَى سَبْعِينَ مِنَ التَّابِعِينَ',
    frontPrompt: 'How many Tabi\'in did Imam Nafi\' recite under, and what was his selection rule?',
    backAnswer: '70 Tabi\'in; he adopted only what 2+ teachers agreed upon and left any solitary (shadh) reading.',
    backDetails:
      'His top 5 teachers were Abu Ja\'far Yazid ibn al-Qa\'qa\', Shaybah ibn Nisah, \'Abd ar-Rahman ibn Hurmuz al-A\'raj, Muslim ibn Jundub, and Yazid ibn Ruman.',
    baytRef: 'Bayt 12',
    unitId: 'unit-0',
  },
  {
    id: 'srs-u0-qaloon-name',
    deck: 'biographies',
    frontTitle: 'Imam Qaloon — Real Name & Nickname',
    frontArabic: 'عيسى بن مينا المدني (قالون)',
    frontPrompt: 'What was Imam Qaloon\'s real name, dates, and why did Nafi\' call him "Qaloon"?',
    backAnswer: '\'Isa ibn Mina al-Madani (120–220 AH). "Qaloon" (kalon) means "excellent / good" in Greek/Roman.',
    backDetails:
      'His great-grandfather was a Byzantine captive brought to Madinah under \'Umar. Nafi\' praised the unmatched beauty of his recitation by saying "Qaloon!" every 30 ayahs.',
    baytRef: 'Bayt 13',
    unitId: 'unit-0',
  },
  {
    id: 'srs-u0-qaloon-deaf',
    deck: 'biographies',
    frontTitle: 'Imam Qaloon\'s Unique Teaching Trait',
    frontArabic: 'شَدِيدُ الصَّمَمِ يَرُدُّ اللَّحْنَ بِالنَّظَرِ',
    frontPrompt: 'How did Imam Qaloon teach and correct students in his later years?',
    backAnswer: 'Despite profound deafness, he read students\' lips with pinpoint precision to correct every lahn.',
    backDetails:
      'He recited the entire Quran to Imam Nafi\' countless times over 20 years until Nafi\' seated him beside a pillar in the Prophet\'s Mosque to teach.',
    baytRef: 'Bayt 13',
    unitId: 'unit-0',
  },
  {
    id: 'srs-u0-shatibiyyah-chain',
    deck: 'biographies',
    frontTitle: 'Exact Tariq al-Shatibiyyah Chain for Qaloon',
    frontArabic: 'طريق الشاطبية لقالون',
    frontPrompt: 'Which direct student of Qaloon forms the sole path of al-Taysir and al-Shatibiyyah?',
    backAnswer: 'Abu Nashit Muhammad ibn Harun (d. 258 AH) → Abu Hassan → Ibn Buyan → al-Dani → al-Shatibi.',
    backDetails:
      'Al-Hulwani\'s path belongs to al-Tayyibah (the Ten Major), NOT Tariq al-Shatibiyyah.',
    unitId: 'unit-0',
  },
  {
    id: 'srs-u0-rumuz',
    deck: 'matn',
    frontTitle: 'Shatibiyyah Rumuz for Nafi\' & Qaloon',
    frontArabic: 'أ — ب — سما — مدني — حرمي',
    frontPrompt: 'Which individual letters and group codes represent Imam Nafi\' and Qaloon in al-Shatibiyyah?',
    backAnswer: 'أ = Nafi\', ب = Qaloon, ج = Warsh; group words: سما (Nafi\'+Ibn Kathir+Abu \'Amr), حرمي (Nafi\'+Ibn Kathir), مدني.',
    backDetails:
      'Whenever a verse of Hirz al-Amani uses أ, ب, سما, حرمي, or مدني, Qaloon is directly included.',
    baytRef: 'Bayt 12–13',
    unitId: 'unit-0',
  },

  // Unit 1: Foundations — Isti'adhah, Basmalah, Mim al-Jam' (5)
  {
    id: 'srs-u1-istiadhah',
    deck: 'usul',
    frontTitle: 'Isti\'adhah for Qaloon',
    frontArabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
    frontPrompt: 'Does Qaloon recite the Isti\'adhah audibly (Jahr) or silently (Ikhfa\')?',
    backAnswer: 'Audibly (Jahr) in public/study recitation, matching the majority.',
    backDetails:
      'Whispering (Ikhfa\') is narrated from Nafi\' via al-Musayyibi, NOT Qaloon. All 4 joining patterns with Basmalah are valid.',
    unitId: 'unit-1',
  },
  {
    id: 'srs-u1-basmalah',
    deck: 'usul',
    frontTitle: 'Basmalah Between Two Surahs',
    frontArabic: 'البسملة بين السورتين',
    frontPrompt: 'How does Qaloon connect the end of one surah to the start of the next (except al-Anfal → at-Tawbah)?',
    backAnswer: 'Obligatory Basmalah between every two surahs (3 valid patterns; joining end+Basmalah then stopping is forbidden).',
    backDetails:
      'Between al-Anfal and at-Tawbah: no Basmalah—only Waqf, Sakt, or Wasl. Same rule as Hafs.',
    baytRef: 'Bayt 100',
    unitId: 'unit-1',
  },
  {
    id: 'srs-u1-mim-jam',
    deck: 'usul',
    frontTitle: 'Mim al-Jam\' Before a Normal Vowelled Letter',
    frontArabic: 'عَلَيْهِمْ غَيْرِ [عَلَيْهِمُۥ غَيْرِ]',
    frontPrompt: 'What are Qaloon\'s two faces on Mim al-Jam\' before a non-hamzah vowelled letter?',
    backAnswer: 'Primary: Sukun (like Hafs). Secondary [in brackets]: Silah — dammah extended into a 2-count waw.',
    backDetails:
      'With Silah, any Idgham Shafawi (before م) or Ikhfa\' Shafawi (before ب) vanishes because the mim is no longer sakin.',
    secondaryBracketEn: 'or: Silah (2-count waw)',
    baytRef: 'Bayt 111',
    unitId: 'unit-1',
  },
  {
    id: 'srs-u1-mim-hamzah',
    deck: 'usul',
    frontTitle: 'Mim al-Jam\' Before Hamzat Qat\'',
    frontArabic: 'عَلَيْهِمْ ءَأَنذَرْتَهُمْ',
    frontPrompt: 'How does Silah of Mim al-Jam\' behave when followed by a hamzat qat\'?',
    backAnswer: 'Silah becomes a Madd Munfasil: 2 counts if reciting with Qasr, or 4 counts if reciting with Tawassut.',
    backDetails:
      'Primary face remains Sukun; if you choose Silah, its length MUST match your active Madd Munfasil duration.',
    secondaryBracketEn: 'or: Silah 2 counts (on Qasr) / 4 counts (on Tawassut)',
    baytRef: 'Bayt 111',
    unitId: 'unit-1',
  },
  {
    id: 'srs-u1-mim-waqf',
    deck: 'usul',
    frontTitle: 'Mim al-Jam\' on Waqf or Before Hamzat al-Wasl',
    frontArabic: 'لَهُمُ الْبُشْرَىٰ | عَلَيْهِمْ (وقفاً)',
    frontPrompt: 'When is Silah NEVER applied to Mim al-Jam\'?',
    backAnswer: 'Never on Waqf (always pure sukun) and never before a sakin/hamzat al-wasl (short dammah without waw).',
    backDetails:
      'Before hamzat al-wasl, Qaloon connects with a plain short dammah (لَهُمُ الْبُشْرَىٰ), exactly like Hafs.',
    unitId: 'unit-1',
  },

  // Unit 2: Madd, Qasr & Ana (5)
  {
    id: 'srs-u2-munfasil',
    deck: 'usul',
    frontTitle: 'Madd Munfasil in Qaloon',
    frontArabic: 'بِمَا أُنزِلَ [بِمَآ أُنزِلَ]',
    frontPrompt: 'What is Qaloon\'s primary duration for Madd Munfasil, and what is his secondary Shatibiyyah face?',
    backAnswer: 'Primary: Qasr (2 counts). Secondary [in brackets]: Tawassut (4 counts).',
    backDetails:
      'Paired with Sukun of Mim al-Jam\', Qasr al-Munfasil is Qaloon\'s most widely recited baseline.',
    secondaryBracketEn: 'or: Tawassut (4 counts)',
    baytRef: 'Bayt 169',
    unitId: 'unit-2',
  },
  {
    id: 'srs-u2-muttasil',
    deck: 'usul',
    frontTitle: 'Madd Muttasil in Qaloon',
    frontArabic: 'السَّمَاءِ | النَّبِيٓءُ',
    frontPrompt: 'How many counts does Qaloon hold Madd Muttasil in Tariq al-Shatibiyyah?',
    backAnswer: 'Strictly 4 counts (Tawassut) — no 5-count option.',
    backDetails:
      'Includes every word where Nafi\' adds a hamzah after a madd letter, such as النَّبِيٓءُ and الْبَرِيٓئَةِ.',
    baytRef: 'Bayt 168',
    unitId: 'unit-2',
  },
  {
    id: 'srs-u2-ana-fath-damm',
    deck: 'usul',
    frontTitle: 'The Word أَنَا Before Open (أَ) or Dammah (أُ) Hamzah',
    frontArabic: 'وَأَنَا أَوَّلُ | أَنَا أُحْيِي',
    frontPrompt: 'How does Qaloon recite أَنَا in wasl before an open or dammah hamzat qat\'?',
    backAnswer: 'Always affirms the alif as Madd Munfasil (2 counts primary [or 4 counts]).',
    backDetails:
      'Unlike Hafs (who drops the alif in wasl), Qaloon pronounces it fully—matching his active Munfasil length.',
    secondaryBracketEn: 'or: 4 counts (on Tawassut)',
    baytRef: 'Bayt 521',
    unitId: 'unit-2',
  },
  {
    id: 'srs-u2-ana-kasr',
    deck: 'tafarrudat',
    frontTitle: 'The Word أَنَا Before Kasrah (إِ) Hamzah',
    frontArabic: 'إِنْ أَنَا إِلَّا نَذِيرٌ',
    frontPrompt: 'What is Qaloon\'s unique Tafarrud on أَنَا before a kasrah hamzah (e.g., 7:188, 46:9)?',
    backAnswer: 'Two faces: Affirm the alif as Munfasil (2 primary [or 4]), OR drop the alif in wasl like Hafs.',
    backDetails:
      'Warsh only drops it before kasrah; Qaloon uniquely permits affirming it (al-muqaddam per Damrah) alongside dropping it.',
    secondaryBracketEn: 'or: drop alif in wasl like Hafs',
    baytRef: 'Bayt 521',
    unitId: 'unit-2',
  },
  {
    id: 'srs-u2-badal-lin',
    deck: 'usul',
    frontTitle: 'Madd al-Badal, Madd al-Lin & Madd Lazim',
    frontArabic: 'ءَامَنُوا | شَيْءٍ | الضَّالِّينَ',
    frontPrompt: 'How does Qaloon treat Madd al-Badal, Madd al-Lin before hamzah, and Madd Lazim?',
    backAnswer: 'Badal = strictly 2 counts; Lin before hamzah = no extra madd (unlike Warsh); Lazim = 6 counts.',
    backDetails:
      'On عٓسٓقٓ [42:2] and كٓهيعٓصٓ [19:1], the \'ayn allows Tawassut (4) or Ishba\' (6 — primary), matching Hafs.',
    unitId: 'unit-2',
  },

  // Unit 3: Ha' al-Kinayah (4)
  {
    id: 'srs-u3-ha-qasr-list',
    deck: 'usul',
    frontTitle: 'Ha\' al-Kinayah Shortened (Qasr) Verbs in Qaloon',
    frontArabic: 'يُؤَدِّهِ | نُؤْتِهِ | نُوَلِّهِ | نُصْلِهِ | أَرْجِهِ | فَأَلْقِهِ',
    frontPrompt: 'How does Qaloon read the ha\' in يُؤَدِّهِ, نُؤْتِهِ, نُوَلِّهِ, نُصْلِهِ, أَرْجِهِ, and فَأَلْقِهِ?',
    backAnswer: 'Plain kasrah WITHOUT Silah (Qasr) in every one of them.',
    backDetails:
      'Unlike Hafs (who lengthens يُؤَدِّهِۦ/نُؤْتِهِۦ/نُوَلِّهِۦ/نُصْلِهِۦ and puts sukun on أَرْجِهْ/فَأَلْقِهْ), Qaloon consistently gives all of them a short kasrah.',
    baytRef: 'Bayt 163',
    unitId: 'unit-3',
  },
  {
    id: 'srs-u3-yattaqihi',
    deck: 'usul',
    frontTitle: 'وَيَتَّقِهِ فَأُولَٰئِكَ [An-Nur 24:52]',
    frontArabic: 'وَيَتَّقِهِ فَأُولَٰئِكَ',
    frontPrompt: 'How does Qaloon recite وَيَتَّقِهِ [24:52] compared to Hafs (وَيَتَّقْهِ)?',
    backAnswer: 'Kasrah on the qaf AND short kasrah on the ha\' (without Silah): wa-yattaqihi.',
    backDetails:
      'Hafs puts sukun on the qaf; Qaloon restores the kasrah on the qaf and keeps the ha\' short (Qasr).',
    baytRef: 'Bayt 161',
    unitId: 'unit-3',
  },
  {
    id: 'srs-u3-fihi-muhanan',
    deck: 'usul',
    frontTitle: 'فِيهِ مُهَانًا [25:69] & أَنسَانِيهِ / عَلَيْهِ اللَّهَ',
    frontArabic: 'وَيَخْلُدْ فِيهِ مُهَانًا | وَمَا أَنسَانِيهِ | عَلَيْهِ اللَّهَ',
    frontPrompt: 'How does Qaloon read فِيهِ مُهَانًا [25:69], أَنسَانِيهُ [18:63], and عَلَيْهُ اللَّهَ [48:10]?',
    backAnswer: 'All three take plain kasrah WITHOUT Silah: fihi muhanan, ansanihi, \'alayhi-llaha.',
    backDetails:
      'Qaloon follows the standard Arabic rule (kasrah after ya\' sakinah, no silah after a sakin), leaving Hafs\'s special exceptions.',
    baytRef: 'Bayt 844',
    unitId: 'unit-3',
  },
  {
    id: 'srs-u3-yatihi-khulf',
    deck: 'usul',
    frontTitle: 'وَمَن يَأْتِهِ مُؤْمِنًا [Ta-Ha 20:75]',
    frontArabic: 'وَمَن يَأْتِهِ مُؤْمِنًا [يَأْتِهِۦ]',
    frontPrompt: 'Which single Ha\' al-Kinayah exception gives Qaloon TWO faces in Tariq al-Shatibiyyah?',
    backAnswer: 'يَأْتِهِ [Ta-Ha 20:75]: Qasr (short kasrah — primary) [or Silah يَأْتِهِۦ like Hafs].',
    backDetails:
      'Meanwhile يَرْضَهُ لَكُمْ [39:7] takes Qasr (short dammah) ONLY, matching Hafs.',
    secondaryBracketEn: 'or: Silah (2-count ya\')',
    baytRef: 'Bayt 163',
    unitId: 'unit-3',
  },

  // Unit 4: Al-Hamzatayn in One Word & Repeated Interrogation (6)
  {
    id: 'srs-u4-h1-fath',
    deck: 'usul',
    frontTitle: 'Two Open Hamzahs in One Word',
    frontArabic: 'ءَٰا۬نذَرْتَهُمْ',
    frontPrompt: 'How does Qaloon recite two open hamzahs in one word (e.g., ءَأَنذَرْتَهُمْ [2:6])?',
    backAnswer: '2-count Idkhal (separating alif) + Tasheel (softening) of the second hamzah toward alif.',
    backDetails:
      'Single face in al-Shatibiyyah—no non-Idkhal option for open+open (except in ءَأَلِهَتُنَا and ءَامَنتُمْ).',
    baytRef: 'Bayt 182 & 196',
    unitId: 'unit-4',
  },
  {
    id: 'srs-u4-h1-kasr-damm',
    deck: 'usul',
    frontTitle: 'Open + Kasrah or Open + Dammah Hamzahs in One Word',
    frontArabic: 'أَٰٮ۪ذَا | أَٰو۬نَبِّئُكُم',
    frontPrompt: 'How does Qaloon read open+kasrah (أَإِذَا) and open+dammah (أَؤُنَبِّئُكُم) in one word?',
    backAnswer: '2-count Idkhal + Tasheel of the second hamzah (toward ya\' for kasrah, toward waw for dammah).',
    backDetails:
      'Applies uniformly across all regular cases, including أَٰو۬نزِلَ [38:8] and أَٰو۬لْقِيَ [54:25].',
    baytRef: 'Bayt 196 & 200',
    unitId: 'unit-4',
  },
  {
    id: 'srs-u4-h1-exceptions',
    deck: 'usul',
    frontTitle: 'Three Cases Where Qaloon OMITS Idkhal',
    frontArabic: 'أَٮ۪مَّةً | ءَامَنتُمْ | ءَا۬لِهَتُنَا',
    frontPrompt: 'In which three one-word hamzah cases does Qaloon perform Tasheel WITHOUT Idkhal?',
    backAnswer: '1) أَئِمَّةً (all 5 places), 2) ءَامَنتُمْ (3 places, because 3 hamzahs converge), 3) ءَأَلِهَتُنَا [43:58].',
    backDetails:
      'Adding an alif when three hamzahs converge (ءَأَامَنتُمْ / ءَأَلِهَتُنَا) is barred by Shatibiyyah Bayt 194.',
    baytRef: 'Bayt 194 & 199',
    unitId: 'unit-4',
  },
  {
    id: 'srs-u4-ashhidu',
    deck: 'usul',
    frontTitle: 'أَشَهِدُوا خَلْقَهُمْ [Az-Zukhruf 43:19]',
    frontArabic: 'أَٰو۬شْهِدُوا [أَو۬شْهِدُوا]',
    frontPrompt: 'How does Qaloon read أَشَهِدُوا [43:19] differently from Hafs?',
    backAnswer: 'Two hamzahs + sakin shin (أَأُشْهِدُوا) → Tasheel of 2nd hamzah WITH Idkhal (primary) [or WITHOUT Idkhal].',
    backDetails:
      'This is the ONLY open+dammah word where Qaloon has khulf between Idkhal and omitting Idkhal.',
    secondaryBracketEn: 'or: without Idkhal (أَو۬شْهِدُوا)',
    baytRef: 'Bayt 200',
    unitId: 'unit-4',
  },
  {
    id: 'srs-u4-istifham-11',
    deck: 'usul',
    frontTitle: 'Al-Istifham al-Mukarrar (11 Places)',
    frontArabic: 'أَٰٮ۪ذَا كُنَّا تُرَابًا إِنَّا',
    frontPrompt: 'What is Nafi\'/Qaloon\'s rule across the 11 repeated-interrogation verses, and which 2 reverse it?',
    backAnswer: 'Question 1st + Statement 2nd in 9 verses; REVERSED (Statement 1st + Question 2nd) in An-Naml 27:67 & Al-\'Ankabut 29:28–29.',
    backDetails:
      'Memorize the reversal pair: Naml (67) and \'Ankabut (28–29) start with إِذَا / إِنَّكُمْ and end with أَٰٮ۪نَّا / أَٰٮ۪نَّكُمْ.',
    unitId: 'unit-4',
  },
  {
    id: 'srs-u4-al-dhakarayn',
    deck: 'usul',
    frontTitle: 'Interrogative Hamzah Before Hamzat al-Wasl (6 Places)',
    frontArabic: 'ءَآلذَّكَرَيْنِ | ءَآللَّهُ | ءَآلْـَٔانَ',
    frontPrompt: 'How does Qaloon read ءَالذَّكَرَيْنِ [6:143–144], ءَاللَّهُ [10:59; 27:59], and ءَالْـَٔانَ [10:51, 91]?',
    backAnswer: '6-count Ibdal (primary) [or Tasheel without Idkhal] — plus a 3rd face of 2-count Ibdal ONLY in ءَالْـَٔانَ due to Naql.',
    backDetails:
      'Never insert an Idkhal alif before a sakin letter or softened hamzat al-wasl.',
    secondaryBracketEn: 'or: Tasheel (and 2-count Ibdal in ءَالْـَٔانَ)',
    baytRef: 'Bayt 229',
    unitId: 'unit-4',
  },

  // Unit 5: Two Words & Single Hamzah (6)
  {
    id: 'srs-u5-h2-open',
    deck: 'usul',
    frontTitle: 'Two Open Hamzahs Across Two Words',
    frontArabic: 'جَا أَمْرُنَا',
    frontPrompt: 'What happens when two open hamzahs meet across two words (جَاءَ أَمْرُنَا)?',
    backAnswer: 'Drop (Isqat) the FIRST hamzah completely; hold the alif 2 counts (primary) [or 4 counts].',
    backDetails:
      'Damrah & StudyQeraat put Qasr (2) first because the cause of madd vanished; al-Taysir & Al-Qasim prefer Tawassut (4).',
    secondaryBracketEn: 'or: Tawassut (4 counts)',
    baytRef: 'Bayt 204',
    unitId: 'unit-5',
  },
  {
    id: 'srs-u5-h2-kasr-damm',
    deck: 'usul',
    frontTitle: 'Two Kasrah or Two Dammah Hamzahs Across Two Words',
    frontArabic: 'هَٰؤُلَآٮ۪ إِن | أَوْلِيَآو۬ أُولَٰئِكَ',
    frontPrompt: 'How does Qaloon read two kasrah or two dammah hamzahs across two words?',
    backAnswer: 'Tasheel (soften) the FIRST hamzah; hold the preceding madd 4 counts (primary) [or 2 counts].',
    backDetails:
      'Unlike open+open (which drops the first), kasrah+kasrah and dammah+dammah preserve a softened trace of the first hamzah.',
    secondaryBracketEn: 'or: Qasr (2 counts)',
    baytRef: 'Bayt 204',
    unitId: 'unit-5',
  },
  {
    id: 'srs-u5-bissu-illa',
    deck: 'usul',
    frontTitle: 'بِالسُّوءِ إِلَّا [Yusuf 12:53]',
    frontArabic: 'بِالسُّوِّ إِلَّا [بِالسُّوٓٮ۪ إِلَّا]',
    frontPrompt: 'What are Qaloon\'s two faces in بِالسُّوءِ إِلَّا [Yusuf 12:53]?',
    backAnswer: 'Primary: Ibdal + Idgham into a doubled kasrah waw (بِالسُّوِّ إِلَّا, no madd). Secondary: Tasheel of 1st hamzah (4 or 2).',
    backDetails:
      'Explicitly versified in al-Shatibiyyah Bayt 205 (وَبِالسُّوءِ إِلَّا أَبْدَلَا ثُمَّ أَدْغَمَا).',
    secondaryBracketEn: 'or: Tasheel with 4 [or 2] counts',
    baytRef: 'Bayt 205',
    unitId: 'unit-5',
  },
  {
    id: 'srs-u5-h2-diff',
    deck: 'usul',
    frontTitle: 'Five Differing-Vowel Hamzah Pairs Across Two Words',
    frontArabic: 'السُّفَهَاءُ وَلَا | السَّمَاءِ يَوِ | يَشَاءُ وِلَىٰ',
    frontPrompt: 'Summarize Qaloon\'s rule for all 5 differing-vowel pairs across two words.',
    backAnswer: 'Always change the 2ND hamzah: 1st Open → Tasheel 2nd; 2nd Open → pure Ibdal (و/ي); Damm+Kasr → Ibdal waw [or Tasheel toward ya\'].',
    backDetails:
      'Examples: تَفِيءَ إِلَى (Tasheel), جَاءَ أُمَّةً (Tasheel), السُّفَهَاءُ وَلَا (Ibdal waw), السَّمَاءِ يَوِ (Ibdal ya\'), يَشَاءُ وِلَىٰ (Ibdal waw [or Tasheel]).',
    secondaryBracketEn: 'Damm+Kasr: or Tasheel toward ya\'',
    baytRef: 'Bayt 209–212',
    unitId: 'unit-5',
  },
  {
    id: 'srs-u5-nabi-hamzah',
    deck: 'tafarrudat',
    frontTitle: 'Imam Nafi\'s Hamzah in النَّبِيءُ & Two Al-Ahzab Exceptions',
    frontArabic: 'النَّبِيٓءُ | لِلنَّبِيِّ إِنْ | النَّبِيِّ إِلَّا',
    frontPrompt: 'How does Qaloon read النَّبِيءُ across the Quran, and what happens in Al-Ahzab 33:50 & 33:53?',
    backAnswer: 'Realized hamzah + 4-count Muttasil everywhere, EXCEPT in 33:50 & 33:53 in wasl where Qaloon reads doubled ya\' like Hafs (and restores hamzah on waqf).',
    backDetails:
      'Also adds hamzah in هُزُؤًا, كُفُؤًا, الْبَرِيٓئَةِ, مِيكَآئِلَ, زَكَرِيَّآءُ, and وَأَوْصَىٰ [2:132] (note: أَرْجِهِ & دَكًّا [18:98] have NO hamzah in Qaloon).',
    baytRef: 'Bayt 458–459',
    unitId: 'unit-5',
  },
  {
    id: 'srs-u5-hamz-mufrad-ibdal',
    deck: 'usul',
    frontTitle: 'Single-Hamzah Ibdal & Drops in Qaloon',
    frontArabic: 'يَاجُوجَ | مُوصَدَةٌ | وَرِيًّا | سَالَ | يُضَاهُونَ | الصَّابِينَ',
    frontPrompt: 'List Qaloon\'s signature single-hamzah Ibdal/drop words.',
    backAnswer: 'يَاجُوجَ وَمَاجُوجَ, مُوصَدَةٌ, مِنسَاتَهُ, سَالَ, وَرِيًّا (Ibdal+Idgham), الصَّابِينَ / الصَّابُونَ, يُضَاهُونَ, لِلَّيْكَةِ (drop), and هَٰا۬نتُمْ / أَرَٮ۬يْتَ (Tasheel).',
    backDetails:
      'Notice also أَوْحَىٰ vs. تَأْمَنَّا, and اللَّائِي [4 places] where Qaloon reads Tasheel of the hamzah (4 or 2) in wasl.',
    baytRef: 'Bayt 220 & 1114',
    unitId: 'unit-5',
  },

  // Unit 6: Naql, Idgham, Sakt, Imalah & Iltiqa' (5)
  {
    id: 'srs-u6-naql-3',
    deck: 'usul',
    frontTitle: 'Qaloon\'s Strictly Three Naql Words',
    frontArabic: 'رِدًا | ءَالْـَٔانَ | عَادٗا ٱلُّاؤْلَىٰ',
    frontPrompt: 'Name the ONLY three words where Qaloon performs Naql, and the 3 Ibtida\' faces of عَادًا الْأُولَىٰ.',
    backAnswer: '1) رِدًا [28:34], 2) ءَالْـَٔانَ [10:51, 91], 3) عَادٗا ٱلُّاؤْلَىٰ [53:50]. Ibtida\' on الْأُولَىٰ: الْأُولَىٰ (primary) [or الُؤْلَىٰ / لُؤْلَىٰ].',
    backDetails:
      'Unlike Warsh (who applies Naql to every sakin before hamzah), Qaloon restricts Naql strictly to these 3 words.',
    secondaryBracketEn: 'Ibtida\' on 53:50: or الُؤْلَىٰ / لُؤْلَىٰ',
    baytRef: 'Bayt 229 & 234',
    unitId: 'unit-6',
  },
  {
    id: 'srs-u6-idgham-sakt',
    deck: 'usul',
    frontTitle: 'Qaloon\'s Idgham Differences & Zero Hafs Sakts',
    frontArabic: 'اتَّخَذتُّ | وَيُعَذِّب مَّن | بَل رَّانَ',
    frontPrompt: 'How do Qaloon\'s Idgham and Sakt rules differ from Hafs?',
    backAnswer: 'Obligatory Idgham in اتَّخَذتُّ & وَيُعَذِّب مَّن [2:284]; Idgham [or Izhar] in ارْكَب مَّعَنَا & يَلْهَث ذَّٰلِكَ; NO Sakt in any of Hafs\'s 4 sakts.',
    backDetails:
      'In مَالِيَهْۜ هَلَكَ [69:28–29], Qaloon retains Sakt (primary) [or Idgham]. In يسٓ وَالْقُرْآنِ & نٓ وَالْقَلَمِ: Izhar (like Hafs).',
    secondaryBracketEn: 'ارْكَب مَّعَنَا & يَلْهَث ذَّٰلِكَ: or Izhar',
    baytRef: 'Bayt 284–285 & 830–831',
    unitId: 'unit-6',
  },
  {
    id: 'srs-u6-imalah-har',
    deck: 'usul',
    frontTitle: 'Qaloon\'s Sole Major Imalah & مُجْرَىٰهَا',
    frontArabic: 'جُرُفٍ ه۪ارٍ | مُجْرَىٰهَا',
    frontPrompt: 'Where is Qaloon\'s ONLY Major Imalah in the entire Quran, and how does he read مَجْر۪ىٰهَا [11:41]?',
    backAnswer: 'Major Imalah ONLY in ه۪ارٍ [At-Tawbah 9:109]. In 11:41, Qaloon reads مُجْرَىٰهَا (dammah on mim + pure Fath, NO imalah).',
    backDetails:
      'On pausing at ه۪ارٍ, the ra\' is pronounced light (tarqiq) due to the preceding imalah.',
    baytRef: 'Bayt 757',
    unitId: 'unit-6',
  },
  {
    id: 'srs-u6-tawrah-fath-taqlil',
    deck: 'usul',
    frontTitle: 'التَّوْرَاةَ & كٓهيعٓصٓ in Tariq al-Shatibiyyah',
    frontArabic: 'التَّوْرَىٰةَ [التَّوْر۪ىٰةَ] | كٓهيعٓصٓ',
    frontPrompt: 'What are Qaloon\'s primary and secondary faces on التَّوْرَاةَ, and what about كٓهيعٓصٓ?',
    backAnswer: 'التَّوْرَاةَ: Pure Fath (primary) [or Taqlil]. كٓهيعٓصٓ [19:1]: Pure Fath (primary consensus; Taqlil noted in footnote as Al-Qasim divergence).',
    backDetails:
      'Remember that التَّوْرَاةَ triggers the famous 5-face Shatibiyyah Tahrir when combined with Munfasil and Mim al-Jam\'.',
    secondaryBracketEn: 'التَّوْرَاةَ: or Taqlil',
    baytRef: 'Bayt 546',
    unitId: 'unit-6',
  },
  {
    id: 'srs-u6-iltiqa-damm',
    deck: 'usul',
    frontTitle: 'Iltiqa\' al-Sakinayn With Dammah',
    frontArabic: 'فَمَنُ اضْطُرَّ | قُلُ ادْعُوا | مَحْظُورَنُ انظُرْ',
    frontPrompt: 'When does Qaloon vowel the first of two consecutive sakins with DAMMAH instead of Hafs\'s kasrah?',
    backAnswer: 'Whenever the next word begins with hamzat al-wasl whose 3rd letter carries a permanent (lazim) dammah.',
    backDetails:
      'Applies to consonants AND tanwin (e.g., خَبِيثَةِنُ اجْتُثَّتْ → خَبِيثَةٍُ اجْتُثَّتْ). Does NOT apply if the 3rd-letter dammah is temporary (e.g., أَنِ امْشُوا).',
    baytRef: 'Bayt 495–496',
    unitId: 'unit-6',
  },

  // Unit 7: Ya'at & Tahrirat (5)
  {
    id: 'srs-u7-yaat-idafah',
    deck: 'yaat',
    frontTitle: 'Ya\'at al-Idafah Core Rule for Qaloon',
    frontArabic: 'إِنِّيَ أَعْلَمُ | عَهْدِيَ الظَّالِمِينَ | وَمَحْيَآيْ',
    frontPrompt: 'What is Qaloon\'s general rule for Ya\'at al-Idafah before hamzah vs. non-hamzah letters?',
    backAnswer: 'Opens (fathah) before hamzat qat\' (except 9 open, 10 kasrah, 2 dammah) and before hamzat al-wasl (except 4). Sakin in وَمَحْيَآيْ, مَعِي, لِي, بَيْتِي [71:28].',
    backDetails:
      'Key surprise for Hafs readers: Qaloon puts SUKUN on مَعِي everywhere before non-hamzah and on وَمَحْيَآيْ [6:162] (6-count Madd Lazim!).',
    baytRef: 'Bayt 390 & 413',
    unitId: 'unit-7',
  },
  {
    id: 'srs-u7-rabbi-inna',
    deck: 'yaat',
    frontTitle: 'Unique Ya\' al-Idafah Khulf: رَبِّي إِنَّ [41:50]',
    frontArabic: 'رَبِّيَ إِنَّ [رَبِّي إِنَّ]',
    frontPrompt: 'Which single Ya\' al-Idafah before kasrah hamzah carries khulf for Qaloon in al-Shatibiyyah?',
    backAnswer: 'وَلَئِن رُّجِعْتُ إِلَىٰ رَبِّي إِنَّ [Fussilat 41:50]: Fathah [or Sukun].',
    backDetails:
      'Do NOT confuse with ذُرِّيَّتِي إِنِّي [46:15], which takes Sukun ONLY (correcting a print slip in the short StudyQeraat chart).',
    secondaryBracketEn: 'or: Sukun (رَبِّي إِنَّ)',
    unitId: 'unit-7',
  },
  {
    id: 'srs-u7-yaat-zawaid',
    deck: 'yaat',
    frontTitle: 'Ya\'at al-Zawa\'id in Qaloon',
    frontArabic: 'يَوْمَ يَأْتِۦ | الدَّاعِ إِذَا دَعَانِ | يَاعِبَادِي',
    frontPrompt: 'How many extra ya\'s does Qaloon affirm in wasl, what happens in 2:186, and which one stays on waqf?',
    backAnswer: '19 affirmed in wasl (dropped in waqf); 2:186 (الدَّاعِ/دَعَانِ) paired khulf (both dropped [primary] or both affirmed in wasl); يَاعِبَادِي [43:68] affirmed in BOTH wasl & waqf.',
    backDetails:
      'In التَّلَاقِ [40:15] & التَّنَادِ [40:32], primary Shatibiyyah consensus (Damrah) drops the ya\' (footnote documents Al-Qasim\'s 2-face note).',
    secondaryBracketEn: '2:186: or affirm both in wasl',
    baytRef: 'Bayt 422 & 436',
    unitId: 'unit-7',
  },
  {
    id: 'srs-u7-tahrir-tawrah',
    deck: 'tahrirat',
    frontTitle: 'The 5 Valid vs. 3 Forbidden Faces of التَّوْرَاةَ',
    frontArabic: 'التَّوْرَاةَ + المنفصل + ميم الجمع',
    frontPrompt: 'Which 3 combinations are FORBIDDEN when التَّوْرَاةَ meets Munfasil and Mim al-Jam\'?',
    backAnswer: 'FORBIDDEN: (1) Fath+Qasr+Sukun, (2) Fath+Tawassut+Silah, (3) Taqlil+Qasr+Silah. The other 5 are valid.',
    backDetails:
      'Al-Badri\'s key: Fath+Qasr → Silah only; Fath+Tawassut → Sukun only; Taqlil+Qasr → Sukun only; Taqlil+Tawassut → BOTH.',
    baytRef: 'Al-Badri vv. 1–4',
    unitId: 'unit-7',
  },
  {
    id: 'srs-u7-tahrir-haantum',
    deck: 'tahrirat',
    frontTitle: 'Tahrir of هَٰأَنتُمْ With Realized Munfasil [3:66]',
    frontArabic: 'هَٰا۬نتُمْ هَٰؤُلَاءِ',
    frontPrompt: 'Why does Aal \'Imran 3:66 permit strictly 6 faces (not 8) for Qaloon?',
    backAnswer: 'Because the changed Munfasil (هَٰا۬نتُمْ) cannot be held longer than the realized Munfasil (هَٰؤُلَاءِ).',
    backDetails:
      'Tawassut (4) on هَٰا۬نتُمْ + Qasr (2) on هَٰؤُلَاءِ is forbidden; the other 3 pairs × 2 Mim faces = 6 valid faces.',
    baytRef: 'Bayt 559–562',
    unitId: 'unit-7',
  },

  // Unit 8: Recurring Farsh, Tafarrudat, Verse Counting & Sajdahs (5)
  {
    id: 'srs-u8-huwa-hiya',
    deck: 'matn',
    frontTitle: 'Sukun on هُوَ & هِيَ After و، ف، ل، ثُمَّ',
    frontArabic: 'وَهْوَ | فَهْوَ | لَهْوَ | وَهْيَ | ثُمَّ هْوَ',
    frontPrompt: 'When does Qaloon put sukun on the ha\' of هُوَ and هِيَ?',
    backAnswer: 'Always after و، ف، ل everywhere in the Quran, and after ثُمَّ in Al-Qasas 28:61 (in wasl only).',
    backDetails:
      'Exception: يمِلَّ هُوَ [2:282] keeps dammah unanimously because the lam is part of a verb, not the particle لَـ.',
    baytRef: 'Bayt 449–450',
    unitId: 'unit-8',
  },
  {
    id: 'srs-u8-recurring-farsh',
    deck: 'matn',
    frontTitle: 'Top Recurring Farsh Signatures of Qaloon',
    frontArabic: 'بِيُوت | خُطْوَٰت | أُكْل | أُذْن | يَحْسِب | تَذَّكَّرُونَ | يَابُنَيِّ',
    frontPrompt: 'How does Qaloon read بُيُوت, خُطُوَات, أُكُل, أُذُن, يَحْسَب, تَذَكَّرُونَ, and يَابُنَيَّ?',
    backAnswer: 'بِيُوت (kasrah), خُطْوَٰت / أُكْل / أُذْن (sukun), يَحْسِب (kasrah), تَذَّكَّرُونَ (shaddah), يَابُنَيِّ (kasrah in all 6 places).',
    backDetails:
      'Also: مَلِكِ [1:4], يُخَادِعُونَ [2:9], يُحْزِنُك (except 21:103), مُبَيَّنَاتٍ (fathah on ya\'), and قُدْس (sukun).',
    baytRef: 'Bayt 494, 503, 538',
    unitId: 'unit-8',
  },
  {
    id: 'srs-u8-ikhtilas-ishmam',
    deck: 'tafarrudat',
    frontTitle: 'Ikhtilas (5 Places) & Ishmam (سِيءَ / سِيئَتْ)',
    frontArabic: 'فَنِع۪مَّا | تَع۬دُّوا | يَه۬دِّي | يَخ۬صِّمُونَ | سِ۫ىٓءَ',
    frontPrompt: 'What are Qaloon\'s faces in فَنِعِمَّا / تَعْدُّوا / يَهْدِّي / يَخْصِّمُونَ, and how does he read سِيءَ / سِيئَتْ?',
    backAnswer: 'Ikhtilas (2/3 vowel — primary) [or full Sukun] in the 5 words; 1/3 dammah + 2/3 kasrah Ishmam in سِيءَ [11:77; 29:33] & سِيئَتْ [67:27].',
    backDetails:
      'Note that تَع۬دُّوا [4:154] with Ikhtilas is one of Qaloon\'s 34 documented Tafarrudat; Al-Qasim notes Ikhtilas only in al-Shatibiyyah.',
    secondaryBracketEn: 'in the 5 Ikhtilas words: or full Sukun (Iskan)',
    baytRef: 'Bayt 448 & 536',
    unitId: 'unit-8',
  },
  {
    id: 'srs-u8-verse-counts',
    deck: 'biographies',
    frontTitle: 'Kufi (6,236) vs. Madani I (6,214) Verse Counts',
    frontArabic: 'العدّ الكوفي (٦٢٣٦) مقابل المدني الأول (٦٢١٤)',
    frontPrompt: 'How many ayahs are in Madani I (Qaloon\'s traditional count) vs. Kufi (Hafs), and how many verse-head positions differ?',
    backAnswer: 'Madani I = 6,214 ayahs vs. Kufi = 6,236 ayahs (22-ayah net difference across 136 verse-head positions).',
    backDetails:
      'Famous examples: Madani I does NOT count the Basmalah in Al-Fatihah as ayah 1 (splits ayah 7 at عَلَيْهِمْ), and does not count standalone Muqatta\'at like الم as separate ayahs.',
    unitId: 'unit-8',
  },
  {
    id: 'srs-u8-sajdahs-11',
    deck: 'usul',
    frontTitle: 'Eleven Prostration Verses (Sajdahs) in Qaloon\'s Mushaf',
    frontArabic: 'سجدات التلاوة الإحدى عشرة',
    frontPrompt: 'Which 4 prostration verses marked in Hafs Mushafs are NOT marked in Qaloon\'s 11-Sajdah Madinan Mushaf?',
    backAnswer: 'The 2nd prostration of Al-Hajj [22:77] and the 3 Mufassal prostrations (An-Najm, Al-Inshiqaq, Al-\'Alaq).',
    backDetails:
      'The 11 marked Sajdahs are: Al-A\'raf, Ar-Ra\'d, An-Nahl, Al-Isra\', Maryam, Al-Hajj (1st), Al-Furqan, An-Naml, As-Sajdah, Sad, and Fussilat.',
    unitId: 'unit-8',
  },
];

export const SRS_CARD_BY_ID: Record<string, SrsCardDefinition> = Object.fromEntries(
  SRS_SEED_CARDS.map((c) => [c.id, c])
);
