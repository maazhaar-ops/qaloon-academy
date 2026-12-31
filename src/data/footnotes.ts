import type { ScholarlyFootnote } from '@/types/qaloon';

export const SCHOLARLY_FOOTNOTES: Record<string, ScholarlyFootnote> = {
  'fn-nafi-origin': {
    id: 'fn-nafi-origin',
    label: 'Lineage & Kunyah of Imam Nafi\'',
    category: 'biographical_source',
    textEn:
      'His full name is Nafi\' ibn \'Abd ar-Rahman ibn Abi Nu\'aym al-Madani, client (mawla) of Ja\'wanah ibn Sha\'ub al-Laythi (ally of Hamzah ibn \'Abd al-Muttalib, or his brother al-\'Abbas). Originally from Isfahan. His kunyah is disputed among Abu \'Abd ar-Rahman, Abu al-Hasan, and Abu \'Abdillah, with Abu Ruwaym being the most famous.',
    sourceCitation: 'Al-Qasim, Qira\'at al-Imam Nafi\' p. 14; Siddiq, Jami\' al-Manafi\' p. 15; Ibn al-Jazari, Ghayat al-Nihayah 2/330.',
  },
  'fn-nafi-70-tabiin': {
    id: 'fn-nafi-70-tabiin',
    label: 'Reading Under Seventy Tabi\'in & Selection Criterion',
    category: 'biographical_source',
    textEn:
      'Abu Qurrah Musa ibn Tariq reported hearing Nafi\' say: "I recited upon seventy of the Tabi\'in." Ishaq al-Musayyibi narrated that Nafi\' said: "I recited upon these teachers, examined whatever two of them agreed upon and adopted it, and left whatever a single one stood alone in, until I compiled this recitation."',
    arabicQuote: 'قَرَأْتُ عَلَى هَؤُلَاءِ فَنَظَرْتُ إِلَى مَا اجْتَمَعَ عَلَيْهِ اثْنَانِ مِنْهُمْ فَأَخَذْتُهُ وَمَا شَذَّ فِيهِ وَاحِدٌ تَرَكْتُهُ حَتَّى أَلَّفْتُ هَذِهِ الْقِرَاءَةَ',
    sourceCitation: 'Siddiq, Jami\' al-Manafi\' pp. 15, 19; Al-Dhahabi, Ma\'rifat al-Qurra\' al-Kibar 1/109.',
  },
  'fn-nafi-musk-karamah': {
    id: 'fn-nafi-musk-karamah',
    label: 'The Scent of Musk (Karamah)',
    category: 'biographical_source',
    textEn:
      'Whenever Nafi\' spoke or taught Quran, his students smelled the fragrance of musk from his mouth. When asked whether he perfumed himself before every lesson, he replied: "I do not touch perfume; rather, I saw the Prophet ﷺ in a dream reciting into my mouth, and since that time I smell this fragrance from my mouth." Imam al-Shatibi alluded to this in Bayt 12: "fa-amma al-karimu s-sirri fi t-tibi Nafi\'un."',
    arabicQuote: 'مَا أَمَسُّ طِيبًا، وَلَكِنِّي رَأَيْتُ النَّبِيَّ ﷺ وَهُوَ يَقْرَأُ فِي فِيَّ فَمِنْ ذَلِكَ الْوَقْتِ أَشَمُّ فِي فِيَّ هَذِهِ الرَّائِحَةَ',
    sourceCitation: 'Siddiq, Jami\' al-Manafi\' p. 19; Damrah, Al-Jisr al-Ma\'mun p. 13; Al-Shatibiyyah v. 12.',
  },
  'fn-nafi-death': {
    id: 'fn-nafi-death',
    label: 'Death & Dying Counsel of Imam Nafi\' (169 AH)',
    category: 'biographical_source',
    textEn:
      'Imam Nafi\' passed away in Madinah in 169 AH (ten years before Imam Malik ibn Anas). When death approached, his sons asked him for parting counsel, and he recited Surah al-Anfal 8:1: "Fear Allah, set right the relations among yourselves, and obey Allah and His Messenger if you are believers."',
    arabicQuote: 'اتَّقُوا اللَّهَ وَأَصْلِحُوا ذَاتَ بَيْنِكُمْ وَأَطِيعُوا اللَّهَ وَرَسُولَهُ إِن كُنتُم مُّؤْمِنِينَ',
    sourceCitation: 'Al-Qasim, Qira\'at al-Imam Nafi\' pp. 15–16; Siddiq, Jami\' al-Manafi\' p. 19.',
  },
  'fn-qaloon-nickname': {
    id: 'fn-qaloon-nickname',
    label: 'Origin of the Nickname "Qaloon" (قالون)',
    category: 'biographical_source',
    textEn:
      'His real name was \'Isa ibn Mina ibn Wardan az-Zuraqi (also said al-Marri), client of Banu Zuhrah, kunyah Abu Musa. His great-grandfather \'Abdullah was a Byzantine/Roman captive brought to Madinah during \'Umar ibn al-Khattab\'s caliphate. Qaloon narrated: "Whenever I recited to Nafi\', he would count thirty verses for me and say \'Qaloon!\'—meaning \'excellent, good\' (kalon) in the Roman/Greek tongue." Some biographers also report he was Nafi\'s stepson (rabib).',
    arabicQuote: 'كَانَ نَافِعٌ إِذَا قَرَأْتُ عَلَيْهِ يَعْقِدُ لِي ثَلَاثِينَ وَيَقُولُ: قَالُونُ، يَعْنِي جَيِّدٌ جَيِّدٌ بِالرُّومِيَّةِ',
    sourceCitation: 'Siddiq, Jami\' al-Manafi\' p. 20; Al-Qasim p. 17–18; Damrah p. 15; Ghayat al-Nihayah 1/615.',
  },
  'fn-qaloon-deafness': {
    id: 'fn-qaloon-deafness',
    label: 'Qaloon\'s Profound Deafness & Lip-Reading Precision',
    category: 'biographical_source',
    textEn:
      'Ibn Abi Hatim and al-Hafiz \'Ali ibn al-Hasan al-Hujistani recorded that Qaloon became severely deaf—even if someone shouted at the top of their voice, he could not hear—yet whenever a student recited the Quran before him, he watched the reciter\'s lips closely and caught every subtle phonetic or grammatical error (lahn).',
    arabicQuote: 'كَانَ قَالُونُ شَدِيدَ الصَّمَمِ فَلَوْ رَفَعْتَ صَوْتَكَ لَا إِلَى غَايَةٍ لَا يَسْمَعُ، فَكَانَ يَنْظُرُ إِلَى شَفَتَيِ الْقَارِئِ فَيَرُدُّ عَلَيْهِ اللَّحْنَ وَالْخَطَأَ',
    sourceCitation: 'Siddiq, Jami\' al-Manafi\' p. 21; Damrah, Al-Jisr al-Ma\'mun p. 16; Ghayat al-Nihayah 1/616.',
  },
  'fn-qaloon-death': {
    id: 'fn-qaloon-death',
    label: 'Year of Passing of Imam Qaloon',
    category: 'biographical_source',
    textEn:
      'The most widely accepted year of Qaloon\'s death in Madinah is 220 AH (at roughly 100 lunar years of age, having been born in 120 AH during the reign of Hisham ibn \'Abd al-Malik). Minority biographical reports cite 205 AH or 225 AH.',
    sourceCitation: 'Siddiq, Jami\' al-Manafi\' p. 21; Al-Qasim p. 18; Ma\'rifat al-Qurra\' al-Kibar 1/156.',
  },
  'fn-shatibiyyah-path': {
    id: 'fn-shatibiyyah-path',
    label: 'Exact Chain of Tariq al-Shatibiyyah for Qaloon',
    category: 'biographical_source',
    textEn:
      'While Imam Qaloon had two major classical transmitters—Abu Nashit Muhammad ibn Harun al-Marwazi (d. 258 AH) and Ahmad ibn Yazid al-Hulwani (d. 250 AH)—Abu \'Amr al-Dani in al-Taysir and Imam al-Shatibi in Hirz al-Amani exclusively selected the single path: Qaloon → Abu Nashit → Judge Abu Hassan Ahmad ibn al-Ash\'ath al-\'Anazi (d. 300 AH) → Abu al-Husayn Ahmad ibn \'Uthman ibn Buyan (d. 344 AH) → Ibrahim ibn \'Umar al-Baghdadi → \'Abd al-Baqi al-Saqqa → Faris ibn Ahmad al-Himsi → al-Dani → al-Shatibi.',
    sourceCitation: 'Al-Qasim, Qira\'at al-Imam Nafi\' pp. 20, 23; Damrah, Al-Jisr al-Ma\'mun p. 127.',
  },
  'fn-istiadhah-ikhfa': {
    id: 'fn-istiadhah-ikhfa',
    label: 'Audible vs. Whispered Isti\'adhah from Nafi\'',
    category: 'secondary_face',
    textEn:
      'Whispering (ikhfa\') the Isti\'adhah is authentically transmitted from Imam Nafi\' via the narration of al-Musayyibi, not from Qaloon. For Qaloon, audible Isti\'adhah (jahr) is the transmitted practice like the majority of reciters (except in silent prayer, private reading, or when not the opening reader in a study circle).',
    sourceCitation: 'Al-Qasim, Qira\'at al-Imam Nafi\' p. 32; Abu Shamah, Ibraz al-Ma\'ani p. 61.',
  },
  'fn-mim-jam-ghunnah': {
    id: 'fn-mim-jam-ghunnah',
    label: 'Effect of Silat Mim al-Jam\' on Labial Ghunnah & Waqf',
    category: 'secondary_face',
    textEn:
      'When choosing the secondary face of Silah (joining Mim al-Jam\' with a lengthened waw), the mim becomes vowelled with dammah instead of sakin—so any Idgham Shafawi (before م) or Ikhfa\' Shafawi (before ب) disappears, replaced by a crisp 2-count waw. Upon stopping (waqf), Silah is never pronounced; the mim always returns to pure sukun with no rawm or ishmam.',
    sourceCitation: 'Quba Guide p. 2; Damrah, Al-Jisr al-Ma\'mun p. 18; Al-Qasim pp. 35, 62.',
  },
  'fn-munfasil-priority': {
    id: 'fn-munfasil-priority',
    label: 'Priority of Qasr over Tawassut in Madd Munfasil',
    category: 'secondary_face',
    textEn:
      'Both Qasr (2 counts) and Tawassut (4 counts) are fully authentic from Qaloon via Tariq al-Shatibiyyah (Bayt 169: fa-in yanfasil fal-qasru badirhu taliban bi-khulfihima). Qasr (2 counts) paired with Iskan of Mim al-Jam\' is the most famous and foremost face in recitation performance (al-muqaddam fi al-ada\'). Note that Madd Muttasil is strictly 4 counts (Tawassut) in al-Shatibiyyah.',
    sourceCitation: 'Damrah, Al-Jisr al-Ma\'mun pp. 17–19; Al-Shatibiyyah vv. 168–169; Siddiq p. 33.',
  },
  'fn-ana-kasrah': {
    id: 'fn-ana-kasrah',
    label: 'The Word أَنَا Before Kasrah Hamzat Qat\'',
    category: 'secondary_face',
    textEn:
      'Before open (أَ) or dammah (أُ) hamzat qat\', Qaloon always affirms the alif of أَنَا in wasl as Madd Munfasil (2 or 4 counts). Before kasrah hamzat qat\' (e.g., إِنْ أَنَا إِلَّا [7:188]), Qaloon uniquely has TWO primary options: affirming the alif as Madd Munfasil (2 counts primary, or 4 counts—this affirmation is al-muqaddam per Damrah p. 18), OR dropping the alif in wasl like Hafs.',
    sourceCitation: 'Damrah, Al-Jisr al-Ma\'mun pp. 17–18, 256; StudyQeraat pp. 2, 6.',
  },
  'fn-yati-khulf': {
    id: 'fn-yati-khulf',
    label: 'Khulf in وَمَن يَأْتِهِ مُؤْمِنًا [Ta-Ha 20:75]',
    category: 'secondary_face',
    textEn:
      'Among the ha\' al-kinayah exceptions in al-Shatibiyyah, يَأْتِهِ [20:75] is the sole word where Qaloon has both faces: Qasr (kasrah without silah, al-muqaddam fi al-ada\') and Silah (يَأْتِهِۦ, 2-count lengthening). All other exceptions (يُؤَدِّهِ، نُؤْتِهِ، نُوَلِّهِ، نُصْلِهِ، أَرْجِهِ، فَأَلْقِهِ، يَتَّقِهِ، يَرْضَهُ) take Qasr only.',
    sourceCitation: 'Damrah, Al-Jisr al-Ma\'mun p. 20; Al-Qasim p. 39; StudyQeraat p. 3.',
  },
  'fn-ashhidu-khulf': {
    id: 'fn-ashhidu-khulf',
    label: 'Two Faces in أَشَهِدُوا خَلْقَهُمْ [Az-Zukhruf 43:19]',
    category: 'secondary_face',
    textEn:
      'Unlike Hafs (single hamzah + open shin: أَشَهِدُوا), Imam Nafi\' reads with two hamzahs (open + dammah) and sakin shin (أَأُشْهِدُوا). Qaloon softens the second hamzah toward waw with TWO valid faces in al-Shatibiyyah: (1) with Idkhal (inserting an alif: أَٰو۬شْهِدُوا — al-muqaddam), or (2) without Idkhal (أَو۬شْهِدُوا).',
    sourceCitation: 'Damrah, Al-Jisr al-Ma\'mun p. 26; Al-Qasim pp. 43–44; StudyQeraat p. 8.',
  },
  'fn-aimmah-taysir': {
    id: 'fn-aimmah-taysir',
    label: 'أَئِمَّةً — Tasheel Only vs. Ibdal Discussion',
    category: 'taysir_divergence',
    textEn:
      'In all five Quranic occurrences of أَئِمَّةً (9:12, 21:73, 28:5, 28:41, 32:24), Qaloon softens (Tasheel) the second hamzah toward ya\' WITHOUT inserting an alif (no Idkhal). Al-Qasim (p. 46 fn.) notes that some commentators of al-Shatibiyyah took Imam al-Shatibi\'s phrase "wa-fi n-nahwi ubdila" as allowing Ibdal to a pure ya\' (أَيِمَّةً), whereas the dominant verifying scholars (al-muharrirun) restrict Tariq al-Shatibiyyah strictly to Tasheel without Idkhal.',
    sourceCitation: 'Al-Qasim, Qira\'at al-Imam Nafi\' p. 46; Damrah p. 26; Siddiq p. 34.',
  },
  'fn-dropped-hamzah-madd': {
    id: 'fn-dropped-hamzah-madd',
    label: 'Madd Length Before a Dropped vs. Softened Hamzah',
    category: 'taysir_divergence',
    textEn:
      'When two same-vowel hamzahs meet across two words, the madd letter before the changed first hamzah permits BOTH Qasr (2) and Tawassut (4). Damrah (p. 28) and StudyQeraat (p. 9) distinguish priority: Qasr (2) is foremost when the hamzah is completely dropped (جَا أَحَدٌ) because the cause of madd vanished, whereas Tawassut (4) is foremost when the hamzah is merely softened (هَٰؤُلَاءِ إِن / أَوْلِيَاءُ أُولَٰئِكَ) because a trace of the hamzah remains. Note: Al-Dani in al-Taysir and Al-Qasim (p. 48) prefer Tawassut (4) in both cases.',
    arabicQuote: 'وَإِنْ حَرْفُ مَدٍّ قَبْلَ هَمْزٍ مُغَيَّرٍ ... يَجُزْ قَصْرُهُ وَالْمَدُّ مَا زَالَ أَعْدَلَا',
    sourceCitation: 'Damrah, Al-Jisr al-Ma\'mun p. 28 (citing Shatibiyyah v. 208); StudyQeraat p. 9; Al-Qasim p. 48.',
  },
  'fn-bissu-illa': {
    id: 'fn-bissu-illa',
    label: 'Two Faces in بِالسُّوءِ إِلَّا [Yusuf 12:53]',
    category: 'secondary_face',
    textEn:
      'In addition to his general rule of softening (Tasheel) the first kasrah hamzah (with 4 or 2 counts on the waw), Qaloon has a special foremost face (al-muqaddam per Damrah p. 27): substituting the first hamzah into a waw and merging the preceding waw into it, producing a doubled kasrah waw with no madd (بِالسُّوِّ إِلَّا). Cited in al-Shatibiyyah Bayt 205.',
    arabicQuote: 'وَبِالسُّوءِ إِلَّا أَبْدَلَا ثُمَّ أَدْغَمَا ... وَفِيهِ خِلَافٌ عَنْهُمَا لَيْسَ مُقْفَلَا',
    sourceCitation: 'Damrah p. 27; StudyQeraat p. 9; Al-Qasim p. 47; Al-Shatibiyyah v. 205.',
  },
  'fn-nabi-two-exceptions': {
    id: 'fn-nabi-two-exceptions',
    label: 'Why لِلنَّبِيِّ إِنْ [33:50] & النَّبِيِّ إِلَّا [33:53] Drop Hamzah in Wasl',
    category: 'secondary_face',
    textEn:
      'Imam Nafi\' uniquely reads النَّبِيءُ and all its derivations with a realized hamzah (creating a 4-count Madd Muttasil). However, in the two verses where the genitive النَّبِيءِ is followed by a kasrah hamzah (Al-Ahzab 33:50 and 33:53), Qaloon turns away from Tasheel in continuous recitation (wasl) to Ibdal + Idgham—reading a doubled kasrah ya\' exactly like Hafs (لِلنَّبِيِّ إِنْ / بُيُوتَ النَّبِيِّ إِلَّا). If stopping (waqf) on the word, Qaloon restores the hamzah (النَّبِيءْ).',
    sourceCitation: 'Damrah pp. 22–23, 27; StudyQeraat p. 13; Al-Qasim p. 51.',
  },
  'fn-alan-faces': {
    id: 'fn-alan-faces',
    label: 'All Faces of ءَالْـَٔانَ [Yunus 10:51, 91] in Wasl & Waqf',
    category: 'tahrir_note',
    textEn:
      'Because Qaloon transfers the hamzah\'s fathah to the lam (Naql) and drops the hamzah, the originally sakin lam becomes vowelled. In continuous recitation (wasl) he has 3 faces on hamzat al-wasl: (1) 6-count Ibdal (considering the original sukun — al-muqaddam), (2) 2-count Ibdal (considering the new fathah), or (3) Tasheel without Idkhal. When stopping (waqf) on ءَالْـَٔانَ, each of those 3 multiplies by the 3 lengths of Madd \'Arid (2/4/6) = 9 faces. In Yunus 10:51 combined with Munfasil + Mim al-Jam\', it yields 12 faces.',
    sourceCitation: 'Damrah p. 24; StudyQeraat p. 15; Siddiq pp. 55–56; Al-Qasim pp. 52–53.',
  },
  'fn-adan-alula': {
    id: 'fn-adan-alula',
    label: 'Three Starting (Ibtida\') Faces of عَادًا الْأُولَىٰ [An-Najm 53:50]',
    category: 'secondary_face',
    textEn:
      'In continuous recitation (wasl), Qaloon transfers the hamzah\'s dammah to the lam, merges the tanwin of عَادًا into the lam, and turns the waw into a sakin hamzah: عَادًا لُّؤْلَىٰ. If one stops on عَادًا and begins on الْأُولَىٰ, Tariq al-Shatibiyyah permits 3 starting faces: (1) الْأُولَىٰ (original form like Hafs — al-muqaddam and praised by Abu \'Amr al-Dani as "the finest and most consistent"), (2) الُؤْلَىٰ (open hamzat wasl + dammah lam + sakin hamzah), and (3) لُؤْلَىٰ (dammah lam + sakin hamzah without hamzat wasl).',
    sourceCitation: 'Damrah pp. 24–25; StudyQeraat p. 15; Al-Qasim p. 53; Siddiq p. 39 fn. 3.',
  },
  'fn-har-imalah': {
    id: 'fn-har-imalah',
    label: 'Qaloon\'s Sole Major Imalah — هَارٍ [At-Tawbah 9:109]',
    category: 'secondary_face',
    textEn:
      'In Tariq al-Shatibiyyah, ه۪ارٍ [9:109] is the ONLY word in the entire Quran where Qaloon performs major Imalah (full inclination of the ha\' and alif toward kasrah/ya\'). When pausing on it, the ra\' is also read lightly (tarqiq) following the preceding imalah. By contrast, in مُجْرَىٰهَا [11:41], Qaloon reads with dammah on the mim and pure fath on the ra\' (no imalah).',
    sourceCitation: 'Damrah p. 30; Al-Qasim pp. 55, 58; StudyQeraat p. 17.',
  },
  'fn-kehyaas-taysir': {
    id: 'fn-kehyaas-taysir',
    label: 'Scholarly Divergence: كٓهيعٓصٓ [Maryam 19:1] (Fath vs. Taqlil)',
    category: 'taysir_divergence',
    textEn:
      'Primary text follows Damrah (Al-Jisr al-Ma\'mun p. 136) and Siddiq (Jami\' al-Manafi\' pp. 51–52), who assign pure Fath on the ha\' and ya\' of كٓهيعٓصٓ as Qaloon\'s single face in Tariq al-Shatibiyyah (since al-Dani\'s al-Taysir narrates pure Fath). Divergence: Dr. Al-Qasim (Qira\'at al-Imam Nafi\' p. 55) lists Taqlil of the ha\' and ya\' under al-Shatibiyyah, while explicitly adding in a footnote that numerous verifying scholars restrict Qaloon to Fath because Taqlil is not from the path of al-Taysir.',
    sourceCitation: 'Damrah p. 136; Siddiq pp. 51–52; Al-Qasim p. 55 fn. 1 (citing al-Taysir p. 147 & al-Nashr 2/67).',
  },
  'fn-tawrah-tahrir': {
    id: 'fn-tawrah-tahrir',
    label: 'The 5 Valid vs. 3 Forbidden Shatibiyyah Faces of التَّوْرَاةَ',
    category: 'tahrir_note',
    textEn:
      'Across the 8 ayahs where التَّوْرَاةَ meets BOTH Madd Munfasil and Mim al-Jam\' (3:93; 5:46, 66, 68, 110; 7:157; 48:29; 61:6), Tariq al-Shatibiyyah permits strictly 5 combinations: (1) Fath + Qasr + Silah, (2) Fath + Tawassut + Sukun, (3) Taqlil + Qasr + Sukun, (4) Taqlil + Tawassut + Sukun, (5) Taqlil + Tawassut + Silah. The remaining 3 combinations (Fath+Qasr+Sukun; Fath+Tawassut+Silah; Taqlil+Qasr+Silah) are strictly prohibited from al-Shatibiyyah, as versified by al-\'Allamah al-Badri. When التَّوْرَاةَ meets Munfasil alone (no Mim al-Jam\', e.g. 3:93a), all 4 combinations (Qasr/Tawassut × Fath/Taqlil) are valid.',
    sourceCitation: 'StudyQeraat pp. 18–20; Damrah p. 30.',
  },
  'fn-haantum-tahrir': {
    id: 'fn-haantum-tahrir',
    label: 'Tahrir of هَٰأَنتُمْ (Changed Munfasil) with Realized Munfasil',
    category: 'tahrir_note',
    textEn:
      'Because the hamzah in هَٰا۬نتُمْ is softened (changed), its Madd Munfasil cannot be held LONGER than an unchanged/realized Madd Munfasil in the same ayah (such as هَٰؤُلَاءِ in 3:66). Therefore, in Aal \'Imran 3:66 there are strictly 6 valid faces (Qasr+Qasr, Qasr+Tawassut, Tawassut+Tawassut × Sukun/Silah of Mim); Tawassut on هَٰأَنتُمْ paired with Qasr on هَٰؤُلَاءِ is prohibited.',
    sourceCitation: 'StudyQeraat p. 14; Siddiq p. 54; Damrah p. 25.',
  },
  'fn-talaq-tanad-taysir': {
    id: 'fn-talaq-tanad-taysir',
    label: 'Scholarly Divergence: التَّلَاقِ [40:15] & التَّنَادِ [40:32]',
    category: 'taysir_divergence',
    textEn:
      'Primary text follows Damrah (Al-Jisr al-Ma\'mun p. 34, citing al-Muzhir & al-Tuhfah al-Saniyyah), who explicitly cautions that Qaloon drops the extra ya\' in BOTH التَّلَاقِ and التَّنَادِ as a single face in Tariq al-Shatibiyyah (since al-Taysir does not affirm it for Qaloon). Divergence: Al-Qasim (p. 70), Siddiq (p. 46), and StudyQeraat (p. 28) record two faces (dropping or affirming the ya\' in wasl, dropping in waqf), with Al-Qasim noting in his footnote that verifying scholars restrict Qaloon to dropping the ya\' per al-Taysir.',
    sourceCitation: 'Damrah pp. 34, 139; Al-Qasim p. 70 fn. 1 (citing al-Taysir p. 69 & al-Nashr 2/190); Siddiq p. 46; StudyQeraat p. 28.',
  },
  'fn-dai-daan': {
    id: 'fn-dai-daan',
    label: 'Paired Faces in الدَّاعِ إِذَا دَعَانِ [Al-Baqarah 2:186]',
    category: 'secondary_face',
    textEn:
      'In Al-Baqarah 2:186, Qaloon has two faces in continuous recitation (wasl) via al-Shatibiyyah: (1) dropping the ya\' in BOTH words like Hafs (al-muqaddam), or (2) affirming the ya\' in BOTH words (الدَّاعِۦ إِذَا دَعَانِۦ). Mixing one affirmed with one dropped is outside Tariq al-Shatibiyyah. On stopping (waqf), both words always drop the ya\'.',
    sourceCitation: 'Damrah p. 32; Al-Qasim pp. 70–71, 325; StudyQeraat p. 28.',
  },
  'fn-rabbi-inna-khulf': {
    id: 'fn-rabbi-inna-khulf',
    label: 'Khulf in رَبِّي إِنَّ [Fussilat 41:50] (Correcting StudyQeraat Slip)',
    category: 'secondary_face',
    textEn:
      'Among Ya\'at al-Idafah before a kasrah hamzah, رَبِّي إِنَّ [Fussilat 41:50] is the unique verse with khulf for Qaloon in al-Shatibiyyah: both Fath (رَبِّيَ إِنَّ, following his base rule) and Sukun (رَبِّي إِنَّ, like Hafs). Note: The short StudyQeraat booklet (p. 23) accidentally printed "bi-khulf" beside ذُرِّيَّتِي إِنِّي [46:15] instead of رَبِّي إِنَّ [41:50]; Al-Qasim (pp. 66–67), Damrah (p. 102), and Siddiq (p. 44) confirm that ذُرِّيَّتِي إِنِّي takes Sukun only while رَبِّي إِنَّ carries the khulf.',
    sourceCitation: 'Al-Qasim pp. 66–67; Damrah pp. 102, 138; Siddiq p. 44.',
  },
  'fn-ikhtilas-iskan-taysir': {
    id: 'fn-ikhtilas-iskan-taysir',
    label: 'Scholarly Divergence: Ikhtilas vs. Iskan in فَنِعِمَّا / تَعْدُّوا / يَهْدِّي / يَخْصِّمُونَ',
    category: 'taysir_divergence',
    textEn:
      'In فَنِعِمَّا [2:271], نِعِمَّا [4:58], تَعْدُّوا [4:154], يَهْدِّي [10:35], and يَخْصِّمُونَ [36:49], Damrah (p. 34, 138), Siddiq (p. 49 fn. 1), and StudyQeraat (p. 29) assign TWO faces in al-Shatibiyyah: Ikhtilas (rapid pronunciation of roughly two-thirds of the vowel — al-muqaddam and preferred by Imam al-Shatibi) and full Sukun (Iskan, narrated in al-Taysir). Divergence: Dr. Al-Qasim (pp. 328–330) restricts al-Shatibiyyah strictly to Ikhtilas, noting Iskan as al-Dani\'s second face in al-Taysir.',
    sourceCitation: 'Damrah pp. 34, 138; Siddiq p. 49 fn. 1; Al-Qasim pp. 328–330.',
  },
  'fn-madani-verse-counts': {
    id: 'fn-madani-verse-counts',
    label: 'Kufi (6,236) vs. Madani I (6,214) & Madani II Verse Numbering',
    category: 'verse_count',
    textEn:
      'Hafs \'an \'Asim follows the Kufi verse count (6,236 ayahs). Traditional Madinan Mushafs of Qaloon follow Al-\'Add al-Madani al-Awwal (6,214 ayahs, narrated from Nafi\' via Abu Ja\'far—with 6 recorded points of disagreement against Shaybah ibn Nisah, e.g. 3:96, 37:167, 80:24, 81:26) or Al-\'Add al-Madani al-Akhir (Madani II, also 6,214 ayahs, used in Dr. Al-Qasim\'s Qaloon tables). Damrah (pp. 245–254) documents all 136 verse-head differences across the 114 surahs between Kufi and Madani I.',
    sourceCitation: 'Damrah, Al-Jisr al-Ma\'mun pp. 245–254; Al-Qasim, Qira\'at al-Imam Nafi\' p. 11.',
  },
  'fn-sajdahs-11': {
    id: 'fn-sajdahs-11',
    label: 'Eleven Prostration Verses (Sajdahs) in Qaloon\'s Mushaf',
    category: 'verse_count',
    textEn:
      'Following the Madinan Maliki school, printed Mushafs of Riwayat Qaloon mark 11 verses of prostration (Sajdat at-Tilawah): Al-A\'raf, Ar-Ra\'d, An-Nahl, Al-Isra\', Maryam, Al-Hajj (first prostration only), Al-Furqan, An-Naml, As-Sajdah, Sad, and Fussilat—omitting the second prostration of Al-Hajj and the three Mufassal prostrations (An-Najm, Al-Inshiqaq, Al-\'Alaq).',
    sourceCitation: 'Damrah, Al-Jisr al-Ma\'mun p. 34.',
  },
};

export const FOOTNOTE_LIST: ScholarlyFootnote[] = Object.values(SCHOLARLY_FOOTNOTES);
