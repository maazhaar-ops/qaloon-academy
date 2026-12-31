import type { CourseUnit } from '@/types/qaloon';

export const UNIT_0: CourseUnit = {
  id: 'unit-0',
  order: 0,
  title: 'Imam Nafi\' & Imam Qaloon',
  titleAr: 'ترجمة الإمامين نافع وقالون وطريق الشاطبية',
  subtitle: 'Biographies, the golden Madinan Isnad, the Shatibiyyah chain of transmission, and Rumuz codes.',
  scopeBadge: 'Biographies & Isnad',
  estimatedMinutes: 18,
  colorTone: 'emerald',
  lessons: [
    {
      id: 'u0-l1',
      unitId: 'unit-0',
      order: 1,
      title: 'Imam Nafi\' al-Madani (70–169 AH)',
      subtitle: 'The Imam of Madinah who learned from 70 Tabi\'in and smelled of musk when reciting.',
      estimatedMinutes: 6,
      xpReward: 40,
      baytRange: 'Bayt 12',
      unlocksSrsCardIds: ['srs-u0-nafi-bio', 'srs-u0-nafi-70'],
      steps: [
        {
          type: 'concept',
          id: 'u0-l1-s1',
          eyebrow: 'Imam of Madinah',
          title: 'Who Was Imam Nafi\' ibn \'Abd ar-Rahman?',
          summary:
            'Born around 70 AH and originally of Isfahani descent, Imam Nafi\' al-Madani (d. 169 AH) was the foremost master of Quranic recitation in the City of the Prophet ﷺ for more than sixty years.',
          analogy:
            'Think of Imam Nafi\' as the consensus curator of Madinah\'s living oral tradition—collecting the recitation of 70 direct students of the Companions into one unified, unbroken standard.',
          keyPoints: [
            {
              primaryEn: 'Full name: Nafi\' ibn \'Abd ar-Rahman ibn Abi Nu\'aym al-Madani, famously known by the kunyah Abu Ruwaym.',
              footnoteIds: ['fn-nafi-origin'],
            },
            {
              primaryEn: 'He recited the Quran under 70 of the Tabi\'in, adopting only what two or more agreed upon and leaving any solitary reading.',
              footnoteIds: ['fn-nafi-70-tabiin'],
            },
            {
              primaryEn: 'Imam Malik ibn Anas testified: "The recitation of Nafi\' is Sunnah" (قراءة نافع سنة).',
            },
            {
              primaryEn: 'Students smelled the scent of musk from his mouth whenever he recited—a blessing after dreaming of the Prophet ﷺ reciting into his mouth.',
              footnoteIds: ['fn-nafi-musk-karamah'],
            },
            {
              primaryEn: 'Passed away in Madinah in 169 AH after counseling his sons with Surah al-Anfal 8:1.',
              footnoteIds: ['fn-nafi-death'],
            },
          ],
          glossaryIds: ['qiraah-riwayah-tariq'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u0-l1-s2',
          title: 'Imam al-Shatibi\'s Tribute to Imam Nafi\'',
          plainEnglishGuide:
            'In the opening Muqaddimah of Hirz al-Amani, Imam al-Shatibi introduces Nafi\' FIRST among all Seven Imams—alluding subtly to his musk fragrance ("al-karimu s-sirri fi t-tibi") and his choice of Madinah as his home.',
          baytIds: ['bayt_nafi_muqaddimah_12'],
          focusTip: 'Notice why Nafi\' is placed #1 in al-Shatibiyyah: he represents the Noble City of the Prophet ﷺ, earning the very first letter of the Arabic alphabet (أ) as his code.',
          glossaryIds: ['ramz-qaloon'],
        },
        {
          type: 'reading_challenge',
          id: 'u0-l1-s3',
          prompt: 'How did Imam Nafi\' select the exact recitation he taught in Al-Masjid an-Nabawi?',
          ayahRef: 'Historical Methodology',
          wordAr: 'قراءة نافع سنة',
          hafsNote: 'Nafi\' studied under 70 Tabi\'in including Abu Ja\'far, Shaybah ibn Nisah, and al-A\'raj.',
          options: [
            { id: 'a', label: 'He adopted whatever 2+ teachers agreed upon and left solitary (shadh) readings' },
            { id: 'b', label: 'He copied a single Kufan teacher verbatim' },
            { id: 'c', label: 'He invented new vowel rules from Arabic poetry' },
          ],
          correctOptionId: 'a',
          explanation: 'Nafi\' explicitly stated that he examined the consensus of his seventy Tabi\'i masters, adopting what two or more agreed upon until he compiled his recitation.',
          footnoteIds: ['fn-nafi-70-tabiin'],
        },
      ],
    },
    {
      id: 'u0-l2',
      unitId: 'unit-0',
      order: 2,
      title: 'Imam Qaloon — \'Isa ibn Mina (120–220 AH)',
      subtitle: 'The "Excellent" reciter of Madinah who perfected every subtle sound—even in profound deafness.',
      estimatedMinutes: 6,
      xpReward: 40,
      baytRange: 'Bayt 13',
      unlocksSrsCardIds: ['srs-u0-qaloon-name', 'srs-u0-qaloon-deaf'],
      steps: [
        {
          type: 'concept',
          id: 'u0-l2-s1',
          eyebrow: 'Imam of Madinah & Its Grammarian',
          title: 'Why Was \'Isa ibn Mina Nicknamed "Qaloon"?',
          summary:
            'Born in Madinah in 120 AH during the caliphate of Hisham ibn \'Abd al-Malik, \'Isa ibn Mina (kunyah Abu Musa) was both the premier Quran reciter and Arabic grammarian of Madinah.',
          keyPoints: [
            {
              primaryEn: 'Nafi\' nicknamed him "Qaloon" (from Greek/Roman kalon = excellent, good) because of the unmatched beauty and precision of his recitation.',
              footnoteIds: ['fn-qaloon-nickname'],
            },
            {
              primaryEn: 'He recited the complete Quran to Imam Nafi\' countless times over roughly twenty years until Nafi\' seated him beside a pillar in the Prophet\'s Mosque to teach.',
            },
            {
              primaryEn: 'In later life he became profoundly deaf—yet he watched his students\' lips closely and caught every single grammatical or phonetic mistake (lahn)!',
              footnoteIds: ['fn-qaloon-deafness'],
            },
            {
              primaryEn: 'He passed away in Madinah in 220 AH at around 100 lunar years of age.',
              secondaryBracketEn: 'minority reports mention 205 AH or 225 AH',
              footnoteIds: ['fn-qaloon-death'],
            },
          ],
          glossaryIds: ['muqaddam-ada'],
        },
        {
          type: 'bayt_spotlight',
          id: 'u0-l2-s2',
          title: 'Bayt 13: Qaloon & His Companionship With Nafi\'',
          plainEnglishGuide:
            'Imam al-Shatibi pairs Qaloon\'s real name (\'Isa) with his honorific ("Qaloon") and highlights the extraordinary devotion of his long companionship with Nafi\'.',
          baytIds: ['bayt_qaloon_muqaddimah_13'],
          focusTip: 'Keep the pair clear: Qaloon (\'Isa, Madinah, code ب) and Warsh (\'Uthman, Egypt, code ج) are Imam Nafi\'s two canonical transmitters.',
          glossaryIds: ['ramz-qaloon'],
        },
        {
          type: 'reading_challenge',
          id: 'u0-l2-s3',
          prompt: 'What does the honorific "Qaloon" (قالون) mean, and who gave it to \'Isa ibn Mina?',
          ayahRef: 'Biography of Qaloon',
          wordAr: 'قَالُونُ — جَيِّدٌ جَيِّدٌ',
          hafsNote: 'His great-grandfather \'Abdullah had Byzantine origins from the era of \'Umar.',
          options: [
            { id: 'a', label: '"Excellent / Good" (in Greek/Roman), given by his teacher Imam Nafi\'' },
            { id: 'b', label: '"Fast reciter", given by Imam al-Shatibi' },
            { id: 'c', label: 'The name of a neighborhood in Kufah' },
          ],
          correctOptionId: 'a',
          explanation: 'Imam Nafi\' would count thirty ayahs while \'Isa recited and exclaim "Qaloon!" (kalon = excellent) in praise of his recitation.',
          footnoteIds: ['fn-qaloon-nickname'],
        },
      ],
    },
    {
      id: 'u0-l3',
      unitId: 'unit-0',
      order: 3,
      title: 'The Golden Isnad & Tariq al-Shatibiyyah',
      subtitle: 'Tracing Qaloon\'s exact unbroken chain from the Prophet ﷺ down to Hirz al-Amani, plus how to read [brackets] & footnotes.',
      estimatedMinutes: 6,
      xpReward: 40,
      unlocksSrsCardIds: ['srs-u0-shatibiyyah-chain', 'srs-u0-rumuz'],
      steps: [
        {
          type: 'visual_rule',
          id: 'u0-l3-s1',
          title: 'Unbroken Chain: Prophet ﷺ → Nafi\' → Qaloon → al-Shatibi',
          subtitle: 'Every rule in Qaloon Academy strictly follows Tariq al-Shatibiyyah (Abu Nashit → Abu Hassan → Ibn Buyan → al-Dani → al-Shatibi).',
          kind: 'isnad_chain',
          isnadChain: [
            {
              generation: 'Revelation',
              nameEn: 'Prophet Muhammad ﷺ',
              nameAr: 'النبي محمد ﷺ',
              note: 'Received from Jibril (peace be upon him) and taught the Companions in Madinah.',
              highlight: true,
            },
            {
              generation: 'Companions',
              nameEn: 'Ubayy ibn Ka\'b, Ibn \'Abbas & Abu Hurayrah',
              nameAr: 'أُبيّ بن كعب وابن عباس وأبو هريرة رضي الله عنهم',
              note: 'Transmitted the living Madinan recitation to the next generation.',
            },
            {
              generation: '70 Tabi\'in',
              nameEn: 'Abu Ja\'far, Shaybah, al-A\'raj, Muslim ibn Jundub & Yazid ibn Ruman',
              nameAr: 'أبو جعفر وشيبة والأعرج ومسلم بن جندب ويزيد بن رومان',
              note: 'Nafi\'s five chief Tabi\'i teachers among seventy masters.',
            },
            {
              generation: 'Imam (Qira\'ah)',
              nameEn: 'Imam Nafi\' al-Madani',
              nameAr: 'الإمام نافع المدني',
              years: '70–169 AH',
              note: 'Imam of Madinah; code أ in al-Shatibiyyah.',
              highlight: true,
            },
            {
              generation: 'Rawi (Riwayah)',
              nameEn: 'Imam Qaloon (\'Isa ibn Mina)',
              nameAr: 'الإمام قالون عيسى بن مينا',
              years: '120–220 AH',
              note: 'Nafi\'s premier Madinan transmitter; code ب in al-Shatibiyyah.',
              highlight: true,
            },
            {
              generation: 'Tariq (Path)',
              nameEn: 'Abu Nashit → Abu Hassan → Ibn Buyan',
              nameAr: 'أبو نشيط ← أبو حسان ← ابن بويان',
              years: 'd. 258 / 300 / 344 AH',
              note: 'The exclusive path selected by al-Dani (al-Taysir) and al-Shatibi (Hirz al-Amani).',
            },
            {
              generation: 'Canonical Text',
              nameEn: 'Abu \'Amr al-Dani → Imam al-Shatibi',
              nameAr: 'أبو عمرو الداني ← الإمام الشاطبي',
              years: 'd. 444 / 590 AH',
              note: 'Author of al-Taysir and the 1,173-bayt poem Hirz al-Amani (al-Shatibiyyah).',
              highlight: true,
            },
          ],
          glossaryIds: ['qiraah-riwayah-tariq', 'ramz-qaloon'],
        },
        {
          type: 'concept',
          id: 'u0-l3-s2',
          eyebrow: 'How This Academy Works',
          title: 'Primary Muqaddam, Inline [Brackets] & Scholarly Footnotes',
          summary:
            'Whenever Qaloon has two authentic faces inside Tariq al-Shatibiyyah, you will see the most accepted face (al-muqaddam fi al-ada\') first, the valid alternate inline in [gold brackets], and scholarly al-Taysir/al-Shatibiyyah notes in clickable footnotes.',
          keyPoints: [
            {
              primaryEn: 'Primary Text = Al-Muqaddam fi al-Ada\' (aligned with Dr. Damrah\'s Al-Jisr al-Ma\'mun & Shaykh Siddiq\'s Jami\' al-Manafi\').',
              secondaryBracketEn: 'Inline gold [brackets] show Qaloon\'s authentic secondary Shatibiyyah face',
              footnoteIds: ['fn-shatibiyyah-path'],
            },
            {
              primaryEn: 'Use the top-bar "Scholarly View / Primary Only" toggle anytime if you want a distraction-free read of only the foremost face.',
            },
            {
              primaryEn: 'Readings exclusively from al-Tayyibah (such as al-Hulwani\'s path) are intentionally excluded so you never mix incompatible chains (tarkib).',
            },
          ],
          glossaryIds: ['muqaddam-ada', 'khulf'],
        },
      ],
    },
  ],
  masteryQuiz: [
    {
      id: 'u0-q1',
      kind: 'biography',
      prompt: 'Which famous statement did Imam Malik ibn Anas make about Imam Nafi\'s recitation?',
      options: [
        { id: 'a', label: '"The recitation of Nafi\' is Sunnah" (قراءة نافع سنة)' },
        { id: 'b', label: '"Nafi\' only read in Kufah"' },
        { id: 'c', label: '"Nafi\' narrated only from Warsh"' },
      ],
      correctOptionId: 'a',
      explanation: 'Imam Malik ibn Anas famously affirmed Qira\'atu Nafi\'in Sunnah, underscoring Madinah\'s unbroken consensus on Nafi\'.',
    },
    {
      id: 'u0-q2',
      kind: 'biography',
      prompt: 'Which direct student of Imam Qaloon forms the sole path of Tariq al-Shatibiyyah?',
      options: [
        { id: 'a', label: 'Abu Nashit Muhammad ibn Harun (d. 258 AH)' },
        { id: 'b', label: 'Ahmad ibn Yazid al-Hulwani (d. 250 AH)' },
        { id: 'c', label: 'Al-Azraq (transmitted Warsh)' },
      ],
      correctOptionId: 'a',
      explanation: 'Al-Dani (al-Taysir) and al-Shatibi exclusively selected Abu Nashit → Abu Hassan → Ibn Buyan; al-Hulwani enters via al-Tayyibah.',
      footnoteIds: ['fn-shatibiyyah-path'],
    },
    {
      id: 'u0-q3',
      kind: 'usul',
      prompt: 'In Matn al-Shatibiyyah, what are the individual letter codes (Rumuz) for Imam Nafi\' and Imam Qaloon?',
      options: [
        { id: 'a', label: 'أ for Nafi\' and ب for Qaloon (with سما / حرمي / مدني as group codes)' },
        { id: 'b', label: 'د for Nafi\' and ج for Qaloon' },
        { id: 'c', label: 'ن for Nafi\' and ع for Qaloon' },
      ],
      correctOptionId: 'a',
      explanation: 'Nafi\' holds أ (first letter of abjad), Qaloon holds ب (second), and Warsh holds ج (third).',
    },
    {
      id: 'u0-q4',
      kind: 'biography',
      prompt: 'What physical challenge did Imam Qaloon face while remaining Madinah\'s foremost teacher?',
      options: [
        { id: 'a', label: 'Profound deafness — yet he corrected students\' subtle mistakes by reading their lips' },
        { id: 'b', label: 'Complete blindness from birth' },
        { id: 'c', label: 'He never lived in Madinah' },
      ],
      correctOptionId: 'a',
      explanation: 'Ibn Abi Hatim and classical biographers record Qaloon\'s extraordinary lip-reading mastery that caught even the subtlest lahn.',
      footnoteIds: ['fn-qaloon-deafness'],
    },
  ],
};
