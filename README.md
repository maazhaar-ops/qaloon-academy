# Qaloon Academy — رواية قالون عن نافع المدني

An interactive course-based web application for learning **Riwayat Qaloon 'an Nafi' al-Madani** strictly via **Tariq al-Shatibiyyah** (Abu Nashit → Abu Hassan → Ibn Buyan → al-Dani → al-Shatibi).

## Key Features

- **Detailed Biographies & Golden Isnad (`/guide`)**: Comprehensive biographies of **Imam Nafi' al-Madani (70–169 AH)** and **Imam Qaloon 'Isa ibn Mina (120–220 AH)** plus a 7-node unbroken transmission chain from the Prophet ﷺ to *Hirz al-Amani*.
- **15-Chapter Recitation Guide (`/guide`)**: Complete Hafs-anchored guide presenting the most accepted recitation (*al-muqaddam fi al-ada'*), with authentic secondary *Shatibiyyah* faces inline in styled **`[gold brackets]`**, clickable superscript footnotes documenting *al-Taysir* / scholarly notes & citations, a 7-symbol Qaloon Mushaf Diacritic Legend, and a global **Full Scholarly View / Primary Muqaddam Only** toggle.
- **Structured Course Path (`/`, `/lesson/[lessonId]`, `/quiz/[unitId]`)**: 9 units, 28 interactive lessons (Concept, Hafs-vs-Qaloon Comparison, Visual Harakat Bars & Word Transforms, Matn Spotlights, Recitation & Tahrir Checks), and 34 mastery quiz questions.
- **Crash Course & Interactive Tahrirat Simulator (`/crash-course`)**: Rapid 15-minute Usul cheat sheet + live 6-scenario Shatibiyyah combination simulator (including the 5 valid vs. 3 forbidden combinations on `التَّوْرَاةَ`, `هَٰأَنتُمْ`, `أَنَا إِلَّا`, `هَٰؤُلَاءِ إِن`, and `ءَالْـَٔانَ`).
- **114-Surah Farsh Explorer (`/farsh`)**: Searchable database of **1,459 Tariq al-Shatibiyyah Farsh entries** across all 114 surahs with forgiving Arabic search normalization, dynamic **Kufi (6,236) ↔ Madani I (6,214)** verse-number toggle (backed by all 136 verse-head differences), **34 Tafarrudat**, and **11 Sajdahs**.
- **Qaloon-Focused Matn Explorer (`/matn`)**: 145 canonical *Matn al-Shatibiyyah* Usul & key Farsh abyat plus al-'Allamah al-Badri's 4-bayt *al-Tawrah* Tahrirat poem with interactive Rumuz tags and collapsible Arabic Sharh.
- **Practice Hub (`/practice`)**: 47 SM-2 spaced-repetition flashcards across 6 decks, 20 Hafs→Qaloon recitation challenges, and 12 Tahrirat legality drills.
- **Local-First + Optional Cross-Device Sync (`/profile`)**: Instant study with zero login wall, optional Google Sign-In cloud sync, JSON backup/restore, Dark mode, and PWA install support.

## Scripts

```bash
npm install
npm run dev           # Local dev server on port 8080
npm run verify:data   # Validate all 9 units, 28 lessons, 114 surahs, verse counts & Matn refs
npm run test:tahrirat # Verify exact valid/forbidden counts across all 6 Tahrirat scenarios
npm run test:srs      # Test SM-2 spaced repetition & deterministic snapshot merging
npm run lint          # Run ESLint
npm run build         # Production Next.js build
```
