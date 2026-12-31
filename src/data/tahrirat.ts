export type TahrirVerdictStatus = 'muqaddam' | 'valid' | 'forbidden';

export interface TahrirDimension {
  id: string;
  label: string;
  labelAr: string;
  options: Array<{ id: string; label: string; labelAr: string }>;
}

export interface TahrirEvaluation {
  status: TahrirVerdictStatus;
  headline: string;
  reasonEn: string;
  reasonAr?: string;
  footnoteId?: string;
}

export interface TahrirScenario {
  id: string;
  title: string;
  titleAr: string;
  ayahRef: string;
  ayahAr: string;
  validCount: number;
  totalCount: number;
  summaryEn: string;
  dimensions: TahrirDimension[];
  defaultSelection: Record<string, string>;
  evaluate: (selection: Record<string, string>) => TahrirEvaluation;
}

export const TAHRIR_SCENARIOS: TahrirScenario[] = [
  {
    id: 'tawrah-full',
    title: 'At-Tawrah + Madd Munfasil + Mim al-Jam\'',
    titleAr: 'اجتماع ﴿التَّوْرَاةَ﴾ مع المنفصل وميم الجمع',
    ayahRef: 'Al-Ma\'idah 5:66 (and 7 other ayahs: 3:93; 5:46, 68, 110; 7:157; 48:29; 61:6)',
    ayahAr: 'وَلَوْ أَنَّهُمْ أَقَامُوا التَّوْرَاةَ وَالْإِنجِيلَ وَمَا أُنزِلَ إِلَيْهِم مِّن رَّبِّهِمْ',
    validCount: 5,
    totalCount: 8,
    summaryEn:
      'Famous Shatibiyyah Tahrir versified by al-\'Allamah al-Badri: out of 8 mathematical combinations (2×2×2), strictly 5 are valid from Hirz al-Amani and 3 are forbidden.',
    dimensions: [
      {
        id: 'tawrah',
        label: 'At-Tawrah (التَّوْرَاةَ)',
        labelAr: 'لفظ التوراة',
        options: [
          { id: 'fath', label: 'Fath (Pure Open)', labelAr: 'الفتح' },
          { id: 'taqlil', label: 'Taqlil (Shaded)', labelAr: 'التقليل' },
        ],
      },
      {
        id: 'munfasil',
        label: 'Madd Munfasil',
        labelAr: 'المد المنفصل',
        options: [
          { id: 'qasr', label: 'Qasr (2 counts)', labelAr: 'القصر' },
          { id: 'tawassut', label: 'Tawassut (4 counts)', labelAr: 'التوسط' },
        ],
      },
      {
        id: 'mim',
        label: 'Mim al-Jam\'',
        labelAr: 'ميم الجمع',
        options: [
          { id: 'sukun', label: 'Sukun (No Silah)', labelAr: 'سكون الميم' },
          { id: 'silah', label: 'Silah (Joined Waw)', labelAr: 'صلة الميم' },
        ],
      },
    ],
    defaultSelection: { tawrah: 'fath', munfasil: 'qasr', mim: 'silah' },
    evaluate: (sel) => {
      const { tawrah, munfasil, mim } = sel;
      if (tawrah === 'fath' && munfasil === 'qasr' && mim === 'sukun') {
        return {
          status: 'forbidden',
          headline: 'Forbidden in Tariq al-Shatibiyyah',
          reasonEn:
            'With Fath on at-Tawrah and Qasr on Madd Munfasil, Mim al-Jam\' MUST take Silah (not Sukun). Al-Badri: "Fa-\'ala l-fathi in qasarta fa-waslun."',
          reasonAr: 'ممنوع من طريق الشاطبية: فعلى الفتح إن قصرت فوصلٌ.',
          footnoteId: 'fn-tawrah-tahrir',
        };
      }
      if (tawrah === 'fath' && munfasil === 'tawassut' && mim === 'silah') {
        return {
          status: 'forbidden',
          headline: 'Forbidden in Tariq al-Shatibiyyah',
          reasonEn:
            'With Fath on at-Tawrah and Tawassut on Madd Munfasil, Mim al-Jam\' MUST take Sukun (not Silah). Al-Badri: "Wa-\'alayhi idha madadta sukun."',
          reasonAr: 'ممنوع من طريق الشاطبية: وعليه إذا مددت سكونُ.',
          footnoteId: 'fn-tawrah-tahrir',
        };
      }
      if (tawrah === 'taqlil' && munfasil === 'qasr' && mim === 'silah') {
        return {
          status: 'forbidden',
          headline: 'Forbidden in Tariq al-Shatibiyyah',
          reasonEn:
            'With Taqlil on at-Tawrah and Qasr on Madd Munfasil, Mim al-Jam\' MUST take Sukun (not Silah). Al-Badri: "Wa-in taqsur fal-sukunu yakun."',
          reasonAr: 'ممنوع من طريق الشاطبية: وإن تقصر فالسكون يكونُ.',
          footnoteId: 'fn-tawrah-tahrir',
        };
      }
      if (tawrah === 'fath' && munfasil === 'qasr' && mim === 'silah') {
        return {
          status: 'muqaddam',
          headline: 'Valid in al-Shatibiyyah (Face #1 — Fath + Qasr + Silah)',
          reasonEn:
            'Valid! Under Fath on at-Tawrah, Qasr pairs exclusively with Silah of Mim al-Jam\'.',
          reasonAr: 'وجه صحيح مقروء به من الشاطبية (الفتح مع القصر والصلة).',
          footnoteId: 'fn-tawrah-tahrir',
        };
      }
      return {
        status: 'valid',
        headline: 'Valid in Tariq al-Shatibiyyah',
        reasonEn:
          tawrah === 'fath'
            ? 'Valid! Under Fath + Tawassut, Mim al-Jam\' takes Sukun.'
            : munfasil === 'qasr'
              ? 'Valid! Under Taqlil + Qasr, Mim al-Jam\' takes Sukun.'
              : 'Valid! Under Taqlil + Tawassut, both Sukun and Silah of Mim al-Jam\' are permitted.',
        reasonAr: 'وجه صحيح من الأوجه الخمسة المحررة في حرز الأماني.',
        footnoteId: 'fn-tawrah-tahrir',
      };
    },
  },
  {
    id: 'mim-munfasil-hamzah',
    title: 'Madd Munfasil + Mim al-Jam\' Before Hamzat Qat\'',
    titleAr: 'المنفصل + ميم الجمع قبل همزة قطع',
    ayahRef: 'Al-Baqarah 2:67 / Al-Baqarah 2:114',
    ayahAr: 'وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِۦ إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تَذْبَحُوا بَقَرَةً',
    validCount: 4,
    totalCount: 6,
    summaryEn:
      'When Mim al-Jam\' is followed by a hamzat qat\', its Silah becomes a Madd Munfasil itself—so Silah length must ALWAYS match the Munfasil length in the same ayah.',
    dimensions: [
      {
        id: 'munfasil',
        label: 'Madd Munfasil',
        labelAr: 'المد المنفصل',
        options: [
          { id: 'qasr', label: 'Qasr (2 counts)', labelAr: 'القصر' },
          { id: 'tawassut', label: 'Tawassut (4 counts)', labelAr: 'التوسط' },
        ],
      },
      {
        id: 'mim',
        label: 'Mim al-Jam\' before Hamzah',
        labelAr: 'ميم الجمع قبل الهمز',
        options: [
          { id: 'sukun', label: 'Sukun (No Silah)', labelAr: 'السكون' },
          { id: 'silah2', label: 'Silah with Qasr (2)', labelAr: 'صلة بالقصر' },
          { id: 'silah4', label: 'Silah with Tawassut (4)', labelAr: 'صلة بالتوسط' },
        ],
      },
    ],
    defaultSelection: { munfasil: 'qasr', mim: 'sukun' },
    evaluate: (sel) => {
      const { munfasil, mim } = sel;
      if (munfasil === 'qasr' && mim === 'sukun') {
        return {
          status: 'muqaddam',
          headline: 'Valid & Foremost (Al-Muqaddam fi al-Ada\')',
          reasonEn: 'Qasr al-Munfasil paired with Sukun of Mim al-Jam\' is Qaloon\'s most famous, primary recitation.',
        };
      }
      if ((munfasil === 'qasr' && mim === 'silah4') || (munfasil === 'tawassut' && mim === 'silah2')) {
        return {
          status: 'forbidden',
          headline: 'Forbidden — Mismatched Munfasil Lengths',
          reasonEn:
            'Silah of Mim al-Jam\' before hamzat qat\' IS a Madd Munfasil. You cannot mix 2-count Munfasil with 4-count Silah (or vice versa) in the same recitation.',
        };
      }
      return {
        status: 'valid',
        headline: 'Valid in Tariq al-Shatibiyyah',
        reasonEn: 'Consistent Munfasil duration across both the regular Munfasil and the Mim al-Jam\' before hamzah.',
      };
    },
  },
  {
    id: 'haantum-haulai',
    title: 'هَٰأَنتُمْ (Changed Munfasil) + Realized Munfasil + Mim',
    titleAr: 'تحرير ﴿هَٰأَنتُمْ هَٰؤُلَاءِ﴾ مع ميم الجمع',
    ayahRef: 'Aal \'Imran 3:66',
    ayahAr: 'هَٰأَنتُمْ هَٰؤُلَاءِ حَاجَجْتُمْ فِيمَا لَكُم بِهِۦ عِلْمٌ',
    validCount: 6,
    totalCount: 8,
    summaryEn:
      'Because the hamzah in هَٰا۬نتُمْ is softened (changed), its madd is weaker than a realized Munfasil (هَٰؤُلَاءِ). You can never hold the changed madd longer than the realized madd.',
    dimensions: [
      {
        id: 'haantum',
        label: 'هَٰا۬نتُمْ (Changed Munfasil)',
        labelAr: 'المنفصل المغير (هأنتم)',
        options: [
          { id: 'qasr', label: 'Qasr (2 counts)', labelAr: 'قصر المغير' },
          { id: 'tawassut', label: 'Tawassut (4 counts)', labelAr: 'توسط المغير' },
        ],
      },
      {
        id: 'haulai',
        label: 'هَٰؤُلَاءِ (Realized Munfasil)',
        labelAr: 'المنفصل المحقق (هؤلاء)',
        options: [
          { id: 'qasr', label: 'Qasr (2 counts)', labelAr: 'قصر المحقق' },
          { id: 'tawassut', label: 'Tawassut (4 counts)', labelAr: 'توسط المحقق' },
        ],
      },
      {
        id: 'mim',
        label: 'Mim al-Jam\'',
        labelAr: 'ميم الجمع',
        options: [
          { id: 'sukun', label: 'Sukun', labelAr: 'سكون الميم' },
          { id: 'silah', label: 'Silah', labelAr: 'صلة الميم' },
        ],
      },
    ],
    defaultSelection: { haantum: 'qasr', haulai: 'qasr', mim: 'sukun' },
    evaluate: (sel) => {
      const { haantum, haulai, mim } = sel;
      if (haantum === 'tawassut' && haulai === 'qasr') {
        return {
          status: 'forbidden',
          headline: 'Forbidden — Weaker Madd Exceeding Stronger Madd',
          reasonEn:
            'You cannot lengthen the changed Munfasil in هَٰا۬نتُمْ to 4 counts while shortening the realized Munfasil in هَٰؤُلَاءِ to 2 counts.',
          footnoteId: 'fn-haantum-tahrir',
        };
      }
      if (haantum === 'qasr' && haulai === 'qasr' && mim === 'sukun') {
        return {
          status: 'muqaddam',
          headline: 'Valid & Foremost (Face #1)',
          reasonEn: 'Qasr on both Munfasils with Sukun of Mim al-Jam\'.',
          footnoteId: 'fn-haantum-tahrir',
        };
      }
      return {
        status: 'valid',
        headline: 'Valid in Tariq al-Shatibiyyah (One of 6 Faces)',
        reasonEn: 'Valid! Changed Munfasil duration is less than or equal to the realized Munfasil duration.',
        footnoteId: 'fn-haantum-tahrir',
      };
    },
  },
  {
    id: 'ana-kasrah-tahrir',
    title: 'أَنَا إِلَّا + Madd Munfasil + Mim al-Jam\'',
    titleAr: 'لفظ ﴿أَنَاْ إِلَّا﴾ مع المنفصل وميم الجمع',
    ayahRef: 'Al-Ahqaf 46:9',
    ayahAr: 'وَمَا أَدْرِي مَا يُفْعَلُ بِي وَلَا بِكُمْ إِنْ أَتَّبِعُ إِلَّا مَا يُوحَىٰ إِلَيَّ وَمَا أَنَا إِلَّا نَذِيرٌ مُّبِينٌ',
    validCount: 8,
    totalCount: 12,
    summaryEn:
      'Before a kasrah hamzah, أَنَا permits dropping the alif OR affirming it as Madd Munfasil—which must match the Munfasil length in the ayah (yielding 8 valid faces).',
    dimensions: [
      {
        id: 'munfasil',
        label: 'Madd Munfasil (وَمَا أَدْرِي / يُوحَىٰ إِلَيَّ)',
        labelAr: 'المد المنفصل',
        options: [
          { id: 'qasr', label: 'Qasr (2 counts)', labelAr: 'القصر' },
          { id: 'tawassut', label: 'Tawassut (4 counts)', labelAr: 'التوسط' },
        ],
      },
      {
        id: 'mim',
        label: 'Mim al-Jam\' (بِكُمْ إِنْ)',
        labelAr: 'ميم الجمع قبل همز',
        options: [
          { id: 'sukun', label: 'Sukun', labelAr: 'سكون الميم' },
          { id: 'silah', label: 'Silah (matching Munfasil)', labelAr: 'صلة الميم' },
        ],
      },
      {
        id: 'ana',
        label: 'أَنَا إِلَّا',
        labelAr: 'لفظ ﴿أَنَاْ﴾ قبل المكسورة',
        options: [
          { id: 'ithbat2', label: 'Affirm Alif — Qasr (2)', labelAr: 'إثبات بالقصر' },
          { id: 'ithbat4', label: 'Affirm Alif — Tawassut (4)', labelAr: 'إثبات بالتوسط' },
          { id: 'hadhf', label: 'Drop Alif (like Hafs)', labelAr: 'حذف الألف' },
        ],
      },
    ],
    defaultSelection: { munfasil: 'qasr', mim: 'sukun', ana: 'ithbat2' },
    evaluate: (sel) => {
      const { munfasil, mim, ana } = sel;
      if ((munfasil === 'qasr' && ana === 'ithbat4') || (munfasil === 'tawassut' && ana === 'ithbat2')) {
        return {
          status: 'forbidden',
          headline: 'Forbidden — أَنَا Must Match Madd Munfasil',
          reasonEn:
            'When affirming the alif of أَنَا before hamzah, it IS a Madd Munfasil and must match the ayah\'s Munfasil length (2 with 2, or 4 with 4).',
          footnoteId: 'fn-ana-kasrah',
        };
      }
      if (munfasil === 'qasr' && mim === 'sukun' && ana === 'ithbat2') {
        return {
          status: 'muqaddam',
          headline: 'Valid & Foremost (Al-Muqaddam)',
          reasonEn: 'Qasr al-Munfasil + Sukun of Mim + affirming the alif of أَنَا with Qasr (2 counts).',
          footnoteId: 'fn-ana-kasrah',
        };
      }
      return {
        status: 'valid',
        headline: 'Valid in Tariq al-Shatibiyyah (One of 8 Faces)',
        reasonEn: 'Valid combination! Dropping the alif of أَنَا is permitted on all 4 Munfasil×Mim combos; affirming it matches the active Munfasil duration.',
        footnoteId: 'fn-ana-kasrah',
      };
    },
  },
  {
    id: 'haulai-in-18',
    title: 'هَٰؤُلَاءِ إِن كُنتُمْ صَادِقِينَ (18 Faces)',
    titleAr: 'تحرير ﴿هَٰؤُلَاءِ إِن كُنتُمْ صَادِقِينَ﴾ — ١٨ وجهاً',
    ayahRef: 'Al-Baqarah 2:31',
    ayahAr: 'فَقَالَ أَنبِئُونِي بِأَسْمَاءِ هَٰؤُلَاءِ إِن كُنتُمْ صَادِقِينَ',
    validCount: 18,
    totalCount: 24,
    summaryEn:
      'Combines Munfasil (هَٰـ), softened-hamzah Muttasil (أُولَاءِ إِن), Mim al-Jam\' (كُنتُمْ), and Waqf \'Arid (صَادِقِينَ). Since changed Muttasil is stronger than Munfasil, Tawassut on هَٰـ + Qasr on أُولَاءِ is excluded: 3 × 2 × 3 = 18 faces.',
    dimensions: [
      {
        id: 'ha',
        label: 'هَٰـ (Munfasil)',
        labelAr: 'ها التنبيه (منفصل)',
        options: [
          { id: 'qasr', label: 'Qasr (2)', labelAr: 'قصر ها' },
          { id: 'tawassut', label: 'Tawassut (4)', labelAr: 'توسط ها' },
        ],
      },
      {
        id: 'ulai',
        label: 'أُولَاءِ إِن (Changed Muttasil)',
        labelAr: 'أولاء (متصل مغير بالتسهيل)',
        options: [
          { id: 'tawassut', label: 'Tawassut (4 — Primary)', labelAr: 'توسط أولاء' },
          { id: 'qasr', label: 'Qasr (2)', labelAr: 'قصر أولاء' },
        ],
      },
      {
        id: 'mim',
        label: 'Mim (كُنتُمْ)',
        labelAr: 'ميم الجمع',
        options: [
          { id: 'sukun', label: 'Sukun', labelAr: 'السكون' },
          { id: 'silah', label: 'Silah (2)', labelAr: 'الصلة' },
        ],
      },
      {
        id: 'arid',
        label: 'Waqf \'Arid (صَادِقِينَ)',
        labelAr: 'العارض للسكون',
        options: [
          { id: '2', label: '2 counts', labelAr: 'حركتان' },
          { id: '4', label: '4 counts', labelAr: '٤ حركات' },
          { id: '6', label: '6 counts', labelAr: '٦ حركات' },
        ],
      },
    ],
    defaultSelection: { ha: 'qasr', ulai: 'tawassut', mim: 'sukun', arid: '4' },
    evaluate: (sel) => {
      const { ha, ulai, mim } = sel;
      if (ha === 'tawassut' && ulai === 'qasr') {
        return {
          status: 'forbidden',
          headline: 'Disallowed — Munfasil Cannot Exceed Changed Muttasil',
          reasonEn:
            'Even after Tasheel, a Madd Muttasil remains stronger than a Madd Munfasil. Lengthening هَٰـ to 4 counts while shortening أُولَاءِ to 2 counts is excluded, leaving 3 × 2 × 3 = 18 valid faces.',
          footnoteId: 'fn-dropped-hamzah-madd',
        };
      }
      if (ha === 'qasr' && ulai === 'tawassut' && mim === 'sukun') {
        return {
          status: 'muqaddam',
          headline: 'Valid & Foremost Combination',
          reasonEn: 'Qasr on Munfasil (هَٰـ), Tawassut on softened Muttasil (أُولَاءِ إِن), and Sukun on Mim al-Jam\'.',
          footnoteId: 'fn-dropped-hamzah-madd',
        };
      }
      return {
        status: 'valid',
        headline: 'Valid in Tariq al-Shatibiyyah (One of 18 Faces)',
        reasonEn: 'Valid combination honoring the hierarchy of madd strengths.',
      };
    },
  },
  {
    id: 'alan-waqf-9',
    title: 'ءَالْـَٔانَ in Yunus (3 Wasl / 9 Waqf / 12 with Munfasil & Mim)',
    titleAr: 'تحرير ﴿ءَالْـَٔانَ﴾ وصلاً ووقفاً',
    ayahRef: 'Yunus 10:51 & 10:91',
    ayahAr: 'أَثُمَّ إِذَا مَا وَقَعَ ءَامَنتُم بِهِۦ ءَالْـَٔانَ وَقَدْ كُنتُم بِهِۦ تَسْتَعْجِلُونَ',
    validCount: 9,
    totalCount: 9,
    summaryEn:
      'With Qaloon\'s Naql of fathah to the lam, ءَالْـَٔانَ has 3 faces in continuous recitation (wasl). When pausing on it (waqf), all 3 combine freely with 2/4/6 counts of Madd \'Arid = 9 valid faces (and in Yunus 10:51 with Munfasil + Mim = 12 faces in wasl).',
    dimensions: [
      {
        id: 'hamzah',
        label: 'Hamzat al-Wasl (ءَالْـَٔانَ)',
        labelAr: 'همزة الوصل بعد الاستفهام',
        options: [
          { id: 'ibdal6', label: 'Ibdal 6 counts (Primary)', labelAr: 'إبدال مع الإشباع (٦)' },
          { id: 'ibdal2', label: 'Ibdal 2 counts (Qasr)', labelAr: 'إبدال مع القصر (٢)' },
          { id: 'tasheel', label: 'Tasheel (No Idkhal)', labelAr: 'تسهيل بين بين' },
        ],
      },
      {
        id: 'waqf',
        label: 'Waqf \'Arid on لَـٰنَ',
        labelAr: 'المد العارض وقفاً',
        options: [
          { id: '2', label: 'Qasr (2)', labelAr: 'قصر (٢)' },
          { id: '4', label: 'Tawassut (4)', labelAr: 'توسط (٤)' },
          { id: '6', label: 'Ishba\' (6)', labelAr: 'إشباع (٦)' },
        ],
      },
    ],
    defaultSelection: { hamzah: 'ibdal6', waqf: '4' },
    evaluate: (sel) => {
      if (sel.hamzah === 'ibdal6') {
        return {
          status: 'muqaddam',
          headline: 'Valid & Foremost (6-Count Ibdal)',
          reasonEn:
            'Considering the lam\'s original sukun before Naql gives 6-count Ibdal (al-muqaddam), freely combining with 2, 4, or 6 counts on waqf.',
          footnoteId: 'fn-alan-faces',
        };
      }
      return {
        status: 'valid',
        headline: 'Valid in Tariq al-Shatibiyyah (One of 9 Waqf Faces)',
        reasonEn:
          sel.hamzah === 'ibdal2'
            ? 'Valid! 2-count Ibdal considers the new fathah transferred to the lam by Naql.'
            : 'Valid! Softening hamzat al-wasl between hamzah and alif without Idkhal.',
        footnoteId: 'fn-alan-faces',
      };
    },
  },
];
