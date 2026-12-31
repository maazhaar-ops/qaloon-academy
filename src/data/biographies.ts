import type { AnnotatedRuleText, IsnadNodeItem } from '@/types/qaloon';

export interface BiographySection {
  id: string;
  heading: string;
  headingAr: string;
  paragraphs: AnnotatedRuleText[];
}

export interface ScholarProfile {
  id: 'nafi' | 'qaloon';
  nameEn: string;
  nameAr: string;
  fullNameEn: string;
  fullNameAr: string;
  kunyahEn: string;
  kunyahAr: string;
  ramz: string;
  bornHijri: string;
  diedHijri: string;
  diedBracket?: string;
  city: string;
  tagline: string;
  quickFacts: Array<{ label: string; value: string; bracket?: string; footnoteIds?: string[] }>;
  sections: BiographySection[];
}

export const IMAM_NAFI_BIO: ScholarProfile = {
  id: 'nafi',
  nameEn: "Imam Nafi' al-Madani",
  nameAr: 'الإِمَامُ نَافِعٌ الْمَدَنِيُّ',
  fullNameEn: "Nafi' ibn 'Abd ar-Rahman ibn Abi Nu'aym al-Madani al-Laythi",
  fullNameAr: 'نَافِعُ بْنُ عَبْدِ الرَّحْمَنِ بْنِ أَبِي نُعَيْمٍ الْمَدَنِيُّ اللَّيْثِيُّ',
  kunyahEn: 'Abu Ruwaym',
  kunyahAr: 'أَبُو رُوَيْمٍ',
  ramz: 'أ',
  bornHijri: 'c. 70 AH',
  diedHijri: '169 AH',
  city: 'Al-Madinah al-Munawwarah',
  tagline: 'Imam of the Reciters of Madinah for over seventy years — Imam Malik declared: "The recitation of Nafi\' is Sunnah."',
  quickFacts: [
    { label: 'Shatibiyyah Ramz', value: 'Alif (أ)', footnoteIds: ['fn-nafi-origin'] },
    { label: 'Birth', value: 'c. 70 AH (reign of \'Abd al-Malik ibn Marwan)' },
    { label: 'Passing', value: '169 AH in Madinah (10 years before Imam Malik)', footnoteIds: ['fn-nafi-death'] },
    { label: 'Teachers', value: '70 Tabi\'in (5 primary Madinan masters)', footnoteIds: ['fn-nafi-70-tabiin'] },
    { label: 'Teaching Tenure', value: 'Over 70 years in the Prophet\'s Mosque ﷺ' },
    { label: 'Famous Transmitters', value: 'Qaloon (ب) & Warsh (ج)' },
  ],
  sections: [
    {
      id: 'nafi-lineage',
      heading: 'Lineage, Origins & Early Madinah',
      headingAr: 'اسْمُهُ وَنَسَبُهُ وَمَوْلِدُهُ',
      paragraphs: [
        {
          primaryEn:
            'Imam Nafi\' ibn \'Abd ar-Rahman ibn Abi Nu\'aym al-Madani was a client (mawla) of Ja\'wanah ibn Sha\'ub al-Laythi, an ally of Hamzah ibn \'Abd al-Muttalib, with ancestral roots in Isfahan.',
          secondaryBracketEn: 'some historians note he was allied to Hamzah\'s brother al-\'Abbas; his kunyah is most famously Abu Ruwaym [also reported as Abu \'Abd ar-Rahman, Abu al-Hasan, or Abu \'Abdillah]',
          footnoteIds: ['fn-nafi-origin'],
        },
        {
          primaryEn:
            'He was born around 70 AH during the caliphate of \'Abd al-Malik ibn Marwan and grew up in the blessed atmosphere of Al-Madinah al-Munawwarah while senior Tabi\'in who had directly recited to the Companions still filled the Prophet\'s Mosque ﷺ.',
        },
      ],
    },
    {
      id: 'nafi-teachers',
      heading: 'Seventy Tabi\'in & Meticulous Verification',
      headingAr: 'شُيُوخُهُ وَشِدَّةُ تَحَرِّيهِ فِي الْقِرَاءَةِ',
      paragraphs: [
        {
          primaryEn:
            'Imam Nafi\' recited the Quran upon seventy of the Tabi\'in. His five most celebrated teachers were: (1) \'Abd ar-Rahman ibn Hurmuz al-A\'raj (student of Abu Hurayrah), (2) Imam Abu Ja\'far Yazid ibn al-Qa\'qa\' (one of the Ten Imams), (3) Shaybah ibn Nisah al-Qadi, (4) Muslim ibn Jundub al-Hudhali, and (5) Yazid ibn Ruman—alongside Salih ibn Khawwat and Ibn Shihab az-Zuhri.',
          footnoteIds: ['fn-nafi-70-tabiin'],
        },
        {
          primaryEn:
            'His scholarly rigor was legendary. Whenever he heard a reading from Abu Ja\'far or another shaykh, he traced who it came from—refusing unverified chains. He then applied a strict consensus principle: whatever two or more of his Madinan masters agreed upon he adopted, and whatever a single teacher stood alone in he set aside, thus authoring the canonical Madinan recitation.',
          footnoteIds: ['fn-nafi-70-tabiin'],
        },
      ],
    },
    {
      id: 'nafi-character',
      heading: 'Character, Praise of the Imams & the Fragrance of Musk',
      headingAr: 'صِفَاتُهُ وَثَنَاءُ الْعُلَمَاءِ وَكَرَامَتُهُ',
      paragraphs: [
        {
          primaryEn:
            'Biographers describe Nafi\' as deep dark-skinned with a handsome, radiant face, warm humor, noble character, asceticism, and generosity. Qaloon testified that Nafi\' was among the purest of people in manners, the finest in recitation, and prayed in the Prophet\'s Mosque ﷺ for sixty years. When teaching, he made recitation easy for students according to their own readings unless a student explicitly requested: "I want your own reading."',
        },
        {
          primaryEn:
            'Al-Layth ibn Sa\'d remarked: "I performed Hajj in 113 AH, and the Imam of the people in Quranic recitation in Madinah was Nafi\' ibn Abi Nu\'aym." Imam Malik ibn Anas—who himself read upon Nafi\'—declared: "Nafi\' is the Imam of the people in recitation; the recitation of Nafi\' is Sunnah."',
        },
        {
          primaryEn:
            'Among his celebrated miracles (karamat) was a distinct fragrance of musk sensed from his mouth whenever he taught—the result of a dream in which the Prophet ﷺ recited into his mouth. Imam al-Shatibi immortalized this in Bayt 12 of Hirz al-Amani.',
          footnoteIds: ['fn-nafi-musk-karamah'],
        },
      ],
    },
    {
      id: 'nafi-students-passing',
      heading: 'Legacy, Students & Passing (169 AH)',
      headingAr: 'تَلَامِيذُهُ وَوَفَاتُهُ',
      paragraphs: [
        {
          primaryEn:
            'Leadership of Quranic recitation in Madinah culminated in Imam Nafi\', who taught for over seventy years [some reports say nearly a century of his life span]. Countless scholars recited under him, including Imam Malik ibn Anas, al-Asma\'i, Abu \'Amr ibn al-\'Ala\', Isma\'il ibn Ja\'far, \'Isa ibn Wardan, Sulayman ibn Jammaz, and his two immortal primary transmitters: \'Isa ibn Mina (Qaloon) and \'Uthman ibn Sa\'id (Warsh).',
        },
        {
          primaryEn:
            'He passed away in Madinah in 169 AH, ten years before Imam Malik. On his deathbed, when his sons asked for his final advice, he recited: "Fear Allah, mend relations among yourselves, and obey Allah and His Messenger if you are believers" (Al-Anfal 8:1).',
          footnoteIds: ['fn-nafi-death'],
        },
      ],
    },
  ],
};

export const IMAM_QALOON_BIO: ScholarProfile = {
  id: 'qaloon',
  nameEn: "Imam Qaloon ('Isa ibn Mina)",
  nameAr: 'الإِمَامُ قَالُونُ (عِيسَى بْنُ مِينَا)',
  fullNameEn: "Abu Musa 'Isa ibn Mina ibn Wardan ibn 'Isa ibn 'Abd as-Samad az-Zuraqi",
  fullNameAr: 'أَبُو مُوسَى عِيسَى بْنُ مِينَا بْنِ وَرْدَانَ الزُّرَقِيُّ الْمَدَنِيُّ',
  kunyahEn: 'Abu Musa',
  kunyahAr: 'أَبُو مُوسَى',
  ramz: 'ب',
  bornHijri: '120 AH',
  diedHijri: '220 AH',
  diedBracket: 'also reported: 205 AH or 225 AH',
  city: 'Al-Madinah al-Munawwarah',
  tagline: 'Chief Reciter & Grammarian of Madinah — nicknamed "Qaloon" ("Excellent") by Imam Nafi\', renowned for catching every subtle error by reading his students\' lips despite profound deafness.',
  quickFacts: [
    { label: 'Shatibiyyah Ramz', value: 'Ba\' (ب)', footnoteIds: ['fn-qaloon-nickname'] },
    { label: 'Birth', value: '120 AH in Madinah (reign of Hisham ibn \'Abd al-Malik)' },
    { label: 'Passing', value: '220 AH in Madinah', bracket: 'minority reports: 205 AH or 225 AH', footnoteIds: ['fn-qaloon-death'] },
    { label: 'Meaning of "Qaloon"', value: '"Good / Excellent" (kalon) in Roman/Greek', footnoteIds: ['fn-qaloon-nickname'] },
    { label: 'Study under Nafi\'', value: 'Began 150 AH + 20 years of companionship after mastery' },
    { label: 'Shatibiyyah Path', value: 'Abu Nashit → Abu Hassan → Ibn Buyan', footnoteIds: ['fn-shatibiyyah-path'] },
  ],
  sections: [
    {
      id: 'qaloon-origin',
      heading: 'Name, Roman Ancestry & the Title "Qaloon"',
      headingAr: 'اسْمُهُ وَلَقَبُهُ وَأَصْلُهُ',
      paragraphs: [
        {
          primaryEn:
            'He is Imam \'Isa ibn Mina ibn Wardan ibn \'Isa ibn \'Abd as-Samad az-Zuraqi [also called al-Marri], client (mawla) of Banu Zuhrah, known by the kunyah Abu Musa. His great-grandfather \'Abdullah had been brought to Madinah as a Roman captive during the caliphate of \'Umar ibn al-Khattab and purchased by one of the Ansar.',
          footnoteIds: ['fn-qaloon-nickname'],
        },
        {
          primaryEn:
            'Born in Madinah in 120 AH, he was deeply attached to Imam Nafi\' [several biographers report he was Nafi\'s stepson (rabib)]. Whenever Qaloon recited upon him, Nafi\' would mark thirty verses and exclaim "Qaloon!"—a Roman/Greek word meaning "excellent" or "fine"—and the title of praise stayed with him for all history.',
          footnoteIds: ['fn-qaloon-nickname'],
        },
      ],
    },
    {
      id: 'qaloon-devotion',
      heading: 'Unmatched Devotion to Nafi\' & Mastery of Arabic',
      headingAr: 'طَلَبُهُ لِلْعِلْمِ وَمُلَازَمَتُهُ لِنَافِعٍ',
      paragraphs: [
        {
          primaryEn:
            'Qaloon began reciting to Imam Nafi\' in 150 AH, stating: "I recited Nafi\'s reading upon him time after time and recorded it in my book." When asked how many complete recitations he had read to Nafi\', he answered: "Too many to count—except that after finishing my formal study, I sat in his company for another twenty years."',
        },
        {
          primaryEn:
            'Eventually Nafi\' told him: "How much longer will you recite to me? Sit beside a pillar in the Mosque so I can send students to recite to you!" Besides Nafi\' (from whom he learned both Nafi\'s and Abu Ja\'far\'s readings), Qaloon also presented the Quran to \'Isa ibn Wardan al-Hadhdha\' and narrated hadith from Nafi\', Muhammad ibn Ja\'far ibn Abi Kathir, and \'Abd ar-Rahman ibn Abi az-Zinad. He devoted his entire life to the Quran and Arabic language until leadership of both Qira\'at and Arabic grammar (nahw) in the Hijaz settled with him.',
        },
      ],
    },
    {
      id: 'qaloon-deafness',
      heading: 'Profound Deafness & Miraculous Lip-Reading Precision',
      headingAr: 'صِفَاتُهُ وَفَهْمُهُ اللَّحْنَ بِحَرَكَةِ الشَّفَتَيْنِ',
      paragraphs: [
        {
          primaryEn:
            'One of the most astonishing accounts in Islamic scholarship is Qaloon\'s deafness: Imam Ibn Abi Hatim and al-Hafiz al-Hujistani recorded that Qaloon was profoundly deaf—even the loudest shout could not reach his ears—yet he continued to teach the Quran by fixing his gaze on the student\'s lips, immediately detecting and correcting every subtle pronunciation slip or grammatical error.',
          footnoteIds: ['fn-qaloon-deafness'],
        },
      ],
    },
    {
      id: 'qaloon-transmission',
      heading: 'Students, Passing (220 AH) & the Shatibiyyah Chain',
      headingAr: 'تَلَامِيذُهُ وَوَفَاتُهُ وَطَرِيقُ الشَّاطِبِيَّةِ',
      paragraphs: [
        {
          primaryEn:
            'Multitudes studied under Qaloon, including his two sons Ahmad and Ibrahim, Isma\'il al-Qadi, Ahmad ibn Salih al-Misri, Abu Zur\'ah ar-Razi, and his two canonical transmitters in the Ten Qira\'at: Abu Nashit Muhammad ibn Harun al-Marwazi (d. 258 AH) and Ahmad ibn Yazid al-Hulwani (d. 250 AH).',
        },
        {
          primaryEn:
            'In Tariq al-Shatibiyyah—the single most widely recited path of Riwayat Qaloon worldwide—Abu \'Amr al-Dani (in al-Taysir) and Imam al-Shatibi (in Hirz al-Amani) transmit exclusively through Abu Nashit → Judge Abu Hassan Ahmad ibn al-Ash\'ath al-\'Anazi (d. 300 AH) → Abu al-Husayn Ahmad ibn \'Uthman ibn Buyan (d. 344 AH). Imam Qaloon passed away in Madinah in 220 AH.',
          secondaryBracketEn: 'minority biographical dates: 205 AH or 225 AH',
          footnoteIds: ['fn-shatibiyyah-path', 'fn-qaloon-death'],
        },
      ],
    },
  ],
};

export const PROPHET_TO_SHATIBIYYAH_ISNAD: IsnadNodeItem[] = [
  {
    generation: 'Revelation',
    nameEn: 'Prophet Muhammad ﷺ',
    nameAr: 'سَيِّدُنَا مُحَمَّدٌ ﷺ',
    note: 'Received the Quran via Jibril عليه السلام in the Seven Ahruf and taught the Companions directly.',
    highlight: true,
  },
  {
    generation: 'Companions (Sahabah)',
    nameEn: 'Ubayy ibn Ka\'b, Zayd ibn Thabit & \'Umar ibn al-Khattab رضي الله عنهم',
    nameAr: 'أُبَيُّ بْنُ كَعْبٍ وَزَيْدُ بْنُ ثَابِتٍ وَعُمَرُ بْنُ الْخَطَّابِ',
    note: 'Taught the senior Madinan reciters: Abu Hurayrah, Ibn \'Abbas, and \'Abdullah ibn \'Ayyash ibn Abi Rabi\'ah.',
  },
  {
    generation: 'Tabi\'in (70 Teachers)',
    nameEn: 'Abu Ja\'far, al-A\'raj, Shaybah ibn Nisah, Muslim ibn Jundub & Yazid ibn Ruman',
    nameAr: 'أَبُو جَعْفَرٍ وَالأَعْرَجُ وَشَيْبَةُ وَمُسْلِمٌ وَيَزِيدُ بْنُ رُومَانَ',
    note: 'Five core Madinan masters among the 70 Tabi\'in upon whom Imam Nafi\' recited.',
  },
  {
    generation: 'The Imam (Ramz: أ)',
    nameEn: 'Imam Nafi\' al-Madani',
    nameAr: 'الإِمَامُ نَافِعُ بْنُ عَبْدِ الرَّحْمَنِ الْمَدَنِيُّ',
    years: '70 – 169 AH',
    note: 'Synthesized the consensus recitation of Madinah; taught in the Prophet\'s Mosque ﷺ for 70+ years.',
    highlight: true,
  },
  {
    generation: 'The Rawi (Ramz: ب)',
    nameEn: 'Imam Qaloon (\'Isa ibn Mina)',
    nameAr: 'الإِمَامُ قَالُونُ (عِيسَى بْنُ مِينَا)',
    years: '120 – 220 AH',
    note: 'Studied from 150 AH and accompanied Nafi\' for 20 years after completion; chief reciter & grammarian of Madinah.',
    highlight: true,
  },
  {
    generation: 'Primary Tariq',
    nameEn: 'Abu Nashit Muhammad ibn Harun al-Marwazi',
    nameAr: 'أَبُو نَشِيطٍ مُحَمَّدُ بْنُ هَارُونَ الْمَرْوَزِيُّ',
    years: 'd. 258 AH',
    note: 'Transmitted via Judge Abu Hassan al-\'Anazi (d. 300 AH) to Ibn Buyan (d. 344 AH).',
  },
  {
    generation: 'Codifiers of Tariq al-Shatibiyyah',
    nameEn: 'Imam Abu \'Amr al-Dani & Imam al-Shatibi',
    nameAr: 'أَبُو عَمْرٍو الدَّانِيُّ (٤٤٤هـ) وَالإِمَامُ الشَّاطِبِيُّ (٥٩٠هـ)',
    years: 'd. 444 AH / d. 590 AH',
    note: 'Al-Dani preserved Ibn Buyan\'s path in al-Taysir; al-Shatibi versified it in Hirz al-Amani (al-Shatibiyyah).',
    highlight: true,
  },
];
