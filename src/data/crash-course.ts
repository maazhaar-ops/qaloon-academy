export interface CrashClusterItem {
  id: string;
  title: string;
  titleAr: string;
  hafsAnchor: string;
  qaloonPrimary: string;
  secondaryBracket?: string;
  exampleAr: string;
  ayahRef: string;
  footnoteId?: string;
  lessonId: string;
}

export interface CrashCluster {
  id: string;
  title: string;
  subtitle: string;
  tone: 'emerald' | 'amber' | 'sky' | 'purple';
  items: CrashClusterItem[];
}

export const CRASH_COURSE_CLUSTERS: CrashCluster[] = [
  {
    id: 'rhythm',
    title: '1. The Core Rhythm of Qaloon',
    subtitle: 'Master these 4 rules and you already have 70% of Qaloon\'s daily recitation cadence.',
    tone: 'emerald',
    items: [
      {
        id: 'cc-mim',
        title: 'Mim al-Jam\' (Plural Mim)',
        titleAr: 'ميم الجمع',
        hafsAnchor: 'Always sakin (عَلَيْهِمْ)',
        qaloonPrimary: 'Sukun like Hafs (Primary)',
        secondaryBracket: 'or: Silah — 2-count waw (2 or 4 before hamzat qat\')',
        exampleAr: 'عَلَيْهِمْ غَيْرِ [عَلَيْهِمُۥ غَيْرِ]',
        ayahRef: 'Al-Fatihah 1:7',
        footnoteId: 'fn-mim-jam-ghunnah',
        lessonId: 'u1-l3',
      },
      {
        id: 'cc-munfasil',
        title: 'Madd Munfasil & Muttasil',
        titleAr: 'المد المنفصل والمتصل',
        hafsAnchor: 'Munfasil 4/5, Muttasil 4/5',
        qaloonPrimary: 'Munfasil: Qasr (2 counts); Muttasil: strictly 4 counts',
        secondaryBracket: 'or: Munfasil Tawassut (4 counts)',
        exampleAr: 'بِمَا أُنزِلَ (٢) | أُولَٰئِكَ (٤)',
        ayahRef: 'Al-Baqarah 2:4–5',
        footnoteId: 'fn-munfasil-priority',
        lessonId: 'u2-l1',
      },
      {
        id: 'cc-ana',
        title: 'The Word أَنَا Before Hamzah',
        titleAr: 'لفظ ﴿أَنَاْ﴾ وصلاً',
        hafsAnchor: 'Alif always dropped in wasl',
        qaloonPrimary: 'Affirm alif before أَ / أُ / إِ as Madd Munfasil (2 counts)',
        secondaryBracket: 'or: 4 counts (and before إِ, dropping alif like Hafs is also valid)',
        exampleAr: 'وَأَنَا أَوَّلُ | إِنْ أَنَا إِلَّا',
        ayahRef: '6:163 / 7:188',
        footnoteId: 'fn-ana-kasrah',
        lessonId: 'u2-l3',
      },
      {
        id: 'cc-ha-kinayah',
        title: 'Ha\' al-Kinayah Shortenings',
        titleAr: 'قصر هاء الكناية',
        hafsAnchor: 'Silah on يُؤَدِّهِۦ, نُؤْتِهِۦ, فِيهِۦ مُهَانًا; sukun on أَرْجِهْ, يَتَّقْهِ',
        qaloonPrimary: 'Kasrah without Silah in all 8 exceptions (and kasrah on qaf in وَيَتَّقِهِ)',
        secondaryBracket: 'in يَأْتِهِ [20:75]: Qasr primary [or Silah يَأْتِهِۦ]',
        exampleAr: 'يُؤَدِّهِ إِلَيْكَ | وَيَتَّقِهِ | فِيهِ مُهَانًا',
        ayahRef: '3:75 / 24:52 / 25:69',
        footnoteId: 'fn-yati-khulf',
        lessonId: 'u3-l1',
      },
    ],
  },
  {
    id: 'hamzah',
    title: '2. The Hamzah Engine',
    subtitle: 'Idkhal + Tasheel inside one word; 1st changes on same vowel, 2nd changes on differing vowels.',
    tone: 'amber',
    items: [
      {
        id: 'cc-h1',
        title: 'Two Hamzahs in One Word',
        titleAr: 'الهمزتان من كلمة',
        hafsAnchor: 'Both realized (ءَأَنذَرْتَهُمْ)',
        qaloonPrimary: '2-count Idkhal alif + Tasheel of 2nd hamzah (open/kasrah/dammah)',
        secondaryBracket: 'No Idkhal in أَئِمَّةً, ءَامَنتُمْ, ءَأَلِهَتُنَا; أَشَهِدُوا [43:19] allows Idkhal [or without]',
        exampleAr: 'ءَٰا۬نذَرْتَهُمْ | أَٰٮ۪ذَا | أَٰو۬نَبِّئُكُم',
        ayahRef: '2:6 / 3:15',
        footnoteId: 'fn-ashhidu-khulf',
        lessonId: 'u4-l1',
      },
      {
        id: 'cc-h2-same',
        title: 'Two Hamzahs (2 Words, Same Vowel)',
        titleAr: 'الهمزتان من كلمتين (متفقتان)',
        hafsAnchor: 'Both realized',
        qaloonPrimary: 'Open+Open: drop 1st (2 counts); Kasrah/Dammah: Tasheel 1st (4 counts)',
        secondaryBracket: 'or: 4 on dropped / 2 on softened; بِالسُّوِّ إِلَّا Ibdal+Idgham primary [or Tasheel]',
        exampleAr: 'جَا أَمْرُنَا | هَٰؤُلَاءِ إِن | بِالسُّوِّ إِلَّا',
        ayahRef: '11:40 / 2:31 / 12:53',
        footnoteId: 'fn-dropped-hamzah-madd',
        lessonId: 'u5-l1',
      },
      {
        id: 'cc-h2-diff',
        title: 'Two Hamzahs (2 Words, Differing)',
        titleAr: 'الهمزتان من كلمتين (مختلفتان)',
        hafsAnchor: 'Both realized',
        qaloonPrimary: '1st Open → Tasheel 2nd; 2nd Open → Ibdal 2nd (و/ي); Damm+Kasr → Ibdal waw',
        secondaryBracket: 'in Damm+Kasr (يَشَاءُ إِلَىٰ): or Tasheel of 2nd toward ya\'',
        exampleAr: 'السُّفَهَاءُ وَلَا | السَّمَاءِ يَوِ | يَشَاءُ وِلَىٰ',
        ayahRef: '2:13 / 2:142',
        lessonId: 'u5-l2',
      },
      {
        id: 'cc-hamz-mufrad',
        title: 'Single Hamzah & Three Naql Words',
        titleAr: 'الهمز المفرد والنقل',
        hafsAnchor: 'النَّبِيُّ, هُزُوًا, كُفُوًا, رِدْءًا, عَادًا الْأُولَىٰ',
        qaloonPrimary: 'Adds hamzah in النَّبِيءُ / هُزُؤًا / كُفُؤًا / مِيكَائِلَ / زَكَرِيَّاءُ; Naql in رِدًا, ءَالْـَٔانَ, عَادٗا ٱلُّاؤْلَىٰ',
        secondaryBracket: 'ءَالْـَٔانَ: 6-count Ibdal [or 2 / Tasheel]; عَادًا الْأُولَىٰ ibtida\': الْأُولَىٰ [or الُؤْلَىٰ / لُؤْلَىٰ]',
        exampleAr: 'النَّبِيٓءُ | هُزُؤًا | رِدًا | عَادٗا ٱلُّاؤْلَىٰ',
        ayahRef: '2:61 / 28:34 / 53:50',
        footnoteId: 'fn-adan-alula',
        lessonId: 'u5-l3',
      },
    ],
  },
  {
    id: 'sounds',
    title: '3. Sound Shifts, Imalah & Ya\'at',
    subtitle: 'Idgham, zero Hafs sakts, one Imalah, one optional Taqlil, dammah on Iltiqa\', and Ya\'at.',
    tone: 'sky',
    items: [
      {
        id: 'cc-idgham-sakt',
        title: 'Idgham & Zero Hafs Sakts',
        titleAr: 'الإدغام وترك سكتات حفص',
        hafsAnchor: '4 obligatory sakts; Izhar in اتَّخَذْتُ & يُعَذِّبُ مَن',
        qaloonPrimary: 'Idgham in اتَّخَذتُّ & وَيُعَذِّب مَّن [2:284]; NO Sakt in Hafs\'s 4 places',
        secondaryBracket: 'ارْكَب مَّعَنَا & يَلْهَث ذَّٰلِكَ: Idgham [or Izhar]; مَالِيَهْۜ هَلَكَ: Sakt [or Idgham]',
        exampleAr: 'اتَّخَذتُّمُ | وَيُعَذِّب مَّن | بَل رَّانَ',
        ayahRef: '2:51 / 2:284 / 83:14',
        lessonId: 'u6-l1',
      },
      {
        id: 'cc-imalah',
        title: 'Imalah (1 Word) & Taqlil (1 Word)',
        titleAr: 'الإمالة والتقليل',
        hafsAnchor: 'Pure Fath (except مَجْر۪ىٰهَا)',
        qaloonPrimary: 'Major Imalah ONLY in ه۪ارٍ [9:109]; pure Fath in التَّوْرَاةَ & مُجْرَىٰهَا',
        secondaryBracket: 'التَّوْرَاةَ: or Taqlil (التَّوْر۪ىٰةَ)',
        exampleAr: 'ه۪ارٍ | التَّوْرَىٰةَ [التَّوْر۪ىٰةَ] | مُجْرَىٰهَا',
        ayahRef: '9:109 / 3:3 / 11:41',
        footnoteId: 'fn-kehyaas-taysir',
        lessonId: 'u6-l2',
      },
      {
        id: 'cc-iltiqa',
        title: 'Dammah on Iltiqa\' al-Sakinayn',
        titleAr: 'ضم الساكن الأول',
        hafsAnchor: 'Kasrah (فَمَنِ اضْطُرَّ، قُلِ ادْعُوا)',
        qaloonPrimary: 'Dammah whenever the next verb\'s 3rd letter has a permanent dammah',
        exampleAr: 'فَمَنُ اضْطُرَّ | قُلُ ادْعُوا | مَحْظُورَنُ انظُرْ',
        ayahRef: '2:173 / 17:56 / 17:20',
        lessonId: 'u6-l3',
      },
      {
        id: 'cc-yaat',
        title: 'Ya\'at al-Idafah & Zawa\'id',
        titleAr: 'ياءات الإضافة والزوائد',
        hafsAnchor: 'Mostly sakin before hamzah; unwritten ya\'s dropped',
        qaloonPrimary: 'Opens Ya\' al-Idafah before hamzah (except 9/10/2); affirms 19 Ya\'at Zawa\'id in wasl + يَاعِبَادِي [43:68] in waqf',
        secondaryBracket: 'رَبِّي إِنَّ [41:50]: Fath [or Sukun]; الدَّاعِ دَعَانِ [2:186]: drop [or affirm both in wasl]',
        exampleAr: 'إِنِّيَ أَعْلَمُ | وَمَحْيَآيْ | يَوْمَ يَأْتِۦ',
        ayahRef: '2:30 / 6:162 / 11:105',
        footnoteId: 'fn-talaq-tanad-taysir',
        lessonId: 'u7-l1',
      },
    ],
  },
  {
    id: 'farsh-sig',
    title: '4. Instant Recurring Farsh Signatures',
    subtitle: 'High-frequency words that immediately distinguish a Qaloon reciter.',
    tone: 'purple',
    items: [
      {
        id: 'cc-huwa',
        title: 'Sukun on وَهْوَ / فَهْوَ / لَهْوَ / وَهْيَ / ثُمَّ هْوَ',
        titleAr: 'إسكان هاء هو وهي',
        hafsAnchor: 'وَهُوَ / وَهِيَ / ثُمَّ هُوَ',
        qaloonPrimary: 'Sukun on the ha\' after و، ف، ل everywhere and after ثُمَّ [28:61 in wasl]',
        exampleAr: 'وَهْوَ بِكُلِّ شَيْءٍ عَلِيمٌ | فَهْيَ كَالْحِجَارَةِ',
        ayahRef: '2:29 / 2:74 / 28:61',
        lessonId: 'u8-l1',
      },
      {
        id: 'cc-recurring',
        title: 'بِيُوت / خُطْوَٰت / أُكْل / أُذْن / يَحْسِب / تَذَّكَّرُونَ',
        titleAr: 'الكلمات الفرشية المتكررة',
        hafsAnchor: 'بُيُوت / خُطُوَات / أُكُل / أُذُن / يَحْسَب / تَذَكَّرُونَ',
        qaloonPrimary: 'Kasrah in بِيُوت & يَحْسِب & يَابُنَيِّ; sukun in خُطْوَٰت & أُكْل & أُذْن; shaddah in تَذَّكَّرُونَ; يُحْزِنُك (except 21:103)',
        exampleAr: 'الْبِيُوتَ | خُطْوَٰتِ | أُكْلَهَا | يَابُنَيِّ',
        ayahRef: 'Recurring across all 30 Juz\'',
        lessonId: 'u8-l1',
      },
      {
        id: 'cc-ikhtilas-ishmam',
        title: 'Ikhtilas (فَنِع۪مَّا) & Ishmam (سِ۫ىٓءَ)',
        titleAr: 'الاختلاس والإشمام',
        hafsAnchor: 'Full kasrah/fathah/sukun; pure kasrah on سِيءَ',
        qaloonPrimary: 'Ikhtilas primary in فَنِع۪مَّا، نِع۪مَّا، تَع۬دُّوا، يَه۬دِّي، يَخ۬صِّمُونَ; 1/3 damm + 2/3 kasr Ishmam in سِيءَ & سِيئَتْ',
        secondaryBracket: 'in Ikhtilas words: or full Sukun (Iskan)',
        exampleAr: 'فَنِع۪مَّا [فَنِعْمَّا] | سِ۫ىٓءَ بِهِمْ',
        ayahRef: '2:271 / 11:77 / 67:27',
        footnoteId: 'fn-ikhtilas-iskan-taysir',
        lessonId: 'u8-l2',
      },
    ],
  },
];
