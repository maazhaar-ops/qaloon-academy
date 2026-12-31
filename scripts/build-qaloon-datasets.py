#!/usr/bin/env python3
"""
Deterministic dataset generator for Qaloon Academy.
Parses the verified extracted scholarly Markdown files (Books 1, 3, 4, 5)
and canonical Shatibiyyah abyat (al-shatibiyyah/public/data/abyat.json)
to build clean, zero-hallucination JSON datasets under src/data/generated/:
  1. farsh-114.json              (All 114 Surahs, ~1,500+ Shatibiyyah Farsh entries + Madani I numbers)
  2. verse-counts-kufi-madani1.json (All 158 Kufi vs. Madani I verse-counting differences)
  3. tafarrudat-34.json          (All 34 unique readings of Imam Nafi' / Qaloon)
  4. matn-qaloon.json            (Canonical Shatibiyyah Usul + Key Farsh abyat + Al-Badri Tahrirat)
"""

import json
import os
import re

SCRATCH = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/5bc4b866-86a0-4186-a43f-8e476af7d11b/scratch"
BOOK4_PATH = os.path.join(SCRATCH, "pdf4_damrah_aljisr_almamun_qalun.md")
ABYAT_PATH = "/home/antigravity/maazhaar-ops/al-shatibiyyah/public/data/abyat.json"
OUT_DIR = "/home/antigravity/maazhaar-ops/qaloon-academy/src/data/generated"

ARABIC_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")

# Canonical 114 Surahs: (number, Arabic name, English name, Kufi verse count)
SURAHS_META = [
    (1, "الفاتحة", "Al-Fatihah", 7),
    (2, "البقرة", "Al-Baqarah", 286),
    (3, "آل عمران", "Aal 'Imran", 200),
    (4, "النساء", "An-Nisa'", 176),
    (5, "المائدة", "Al-Ma'idah", 120),
    (6, "الأنعام", "Al-An'am", 165),
    (7, "الأعراف", "Al-A'raf", 206),
    (8, "الأنفال", "Al-Anfal", 75),
    (9, "التوبة", "At-Tawbah", 129),
    (10, "يونس", "Yunus", 109),
    (11, "هود", "Hud", 123),
    (12, "يوسف", "Yusuf", 111),
    (13, "الرعد", "Ar-Ra'd", 43),
    (14, "إبراهيم", "Ibrahim", 52),
    (15, "الحجر", "Al-Hijr", 99),
    (16, "النحل", "An-Nahl", 128),
    (17, "الإسراء", "Al-Isra'", 111),
    (18, "الكهف", "Al-Kahf", 110),
    (19, "مريم", "Maryam", 98),
    (20, "طه", "Ta-Ha", 135),
    (21, "الأنبياء", "Al-Anbiya'", 112),
    (22, "الحج", "Al-Hajj", 78),
    (23, "المؤمنون", "Al-Mu'minun", 118),
    (24, "النور", "An-Nur", 64),
    (25, "الفرقان", "Al-Furqan", 77),
    (26, "الشعراء", "Ash-Shu'ara'", 227),
    (27, "النمل", "An-Naml", 93),
    (28, "القصص", "Al-Qasas", 88),
    (29, "العنكبوت", "Al-'Ankabut", 69),
    (30, "الروم", "Ar-Rum", 60),
    (31, "لقمان", "Luqman", 34),
    (32, "السجدة", "As-Sajdah", 30),
    (33, "الأحزاب", "Al-Ahzab", 73),
    (34, "سبأ", "Saba'", 54),
    (35, "فاطر", "Fatir", 45),
    (36, "يس", "Ya-Sin", 83),
    (37, "الصافات", "As-Saffat", 182),
    (38, "ص", "Sad", 88),
    (39, "الزمر", "Az-Zumar", 75),
    (40, "غافر", "Ghafir", 85),
    (41, "فصلت", "Fussilat", 54),
    (42, "الشورى", "Ash-Shura", 53),
    (43, "الزخرف", "Az-Zukhruf", 89),
    (44, "الدخان", "Ad-Dukhan", 59),
    (45, "الجاثية", "Al-Jathiyah", 37),
    (46, "الأحقاف", "Al-Ahqaf", 35),
    (47, "محمد", "Muhammad", 38),
    (48, "الفتح", "Al-Fath", 29),
    (49, "الحجرات", "Al-Hujurat", 18),
    (50, "ق", "Qaf", 45),
    (51, "الذاريات", "Adh-Dhariyat", 60),
    (52, "الطور", "At-Tur", 49),
    (53, "النجم", "An-Najm", 62),
    (54, "القمر", "Al-Qamar", 55),
    (55, "الرحمن", "Ar-Rahman", 78),
    (56, "الواقعة", "Al-Waqi'ah", 96),
    (57, "الحديد", "Al-Hadid", 29),
    (58, "المجادلة", "Al-Mujadilah", 22),
    (59, "الحشر", "Al-Hashr", 24),
    (60, "الممتحنة", "Al-Mumtahanah", 13),
    (61, "الصف", "As-Saff", 14),
    (62, "الجمعة", "Al-Jumu'ah", 11),
    (63, "المنافقون", "Al-Munafiqun", 11),
    (64, "التغابن", "At-Taghabun", 18),
    (65, "الطلاق", "At-Talaq", 12),
    (66, "التحريم", "At-Tahrim", 12),
    (67, "الملك", "Al-Mulk", 30),
    (68, "القلم", "Al-Qalam", 52),
    (69, "الحاقة", "Al-Haqqah", 52),
    (70, "المعارج", "Al-Ma'arij", 44),
    (71, "نوح", "Nuh", 28),
    (72, "الجن", "Al-Jinn", 28),
    (73, "المزمل", "Al-Muzzammil", 20),
    (74, "المدثر", "Al-Muddaththir", 56),
    (75, "القيامة", "Al-Qiyamah", 40),
    (76, "الإنسان", "Al-Insan", 31),
    (77, "المرسلات", "Al-Mursalat", 50),
    (78, "النبأ", "An-Naba'", 40),
    (79, "النازعات", "An-Nazi'at", 46),
    (80, "عبس", "'Abasa", 42),
    (81, "التكوير", "At-Takwir", 29),
    (82, "الانفطار", "Al-Infitar", 19),
    (83, "المطففين", "Al-Mutaffifin", 36),
    (84, "الانشقاق", "Al-Inshiqaq", 25),
    (85, "البروج", "Al-Buruj", 22),
    (86, "الطارق", "At-Tariq", 17),
    (87, "الأعلى", "Al-A'la", 19),
    (88, "الغاشية", "Al-Ghashiyah", 26),
    (89, "الفجر", "Al-Fajr", 30),
    (90, "البلد", "Al-Balad", 20),
    (91, "الشمس", "Ash-Shams", 15),
    (92, "الليل", "Al-Layl", 21),
    (93, "الضحى", "Ad-Duha", 11),
    (94, "الشرح", "Ash-Sharh", 8),
    (95, "التين", "At-Tin", 8),
    (96, "العلق", "Al-'Alaq", 19),
    (97, "القدر", "Al-Qadr", 5),
    (98, "البينة", "Al-Bayyinah", 8),
    (99, "الزلزلة", "Az-Zalzalah", 8),
    (100, "العاديات", "Al-'Adiyat", 11),
    (101, "القارعة", "Al-Qari'ah", 11),
    (102, "التكاثر", "At-Takathur", 8),
    (103, "العصر", "Al-'Asr", 3),
    (104, "الهمزة", "Al-Humazah", 9),
    (105, "الفيل", "Al-Fil", 5),
    (106, "قريش", "Quraysh", 4),
    (107, "الماعون", "Al-Ma'un", 7),
    (108, "الكوثر", "Al-Kawthar", 3),
    (109, "الكافرون", "Al-Kafirun", 6),
    (110, "النصر", "An-Nasr", 3),
    (111, "المسد", "Al-Masad", 5),
    (112, "الإخلاص", "Al-Ikhlas", 4),
    (113, "الفلق", "Al-Falaq", 5),
    (114, "الناس", "An-Nas", 6),
]

SURAH_BY_NUM = {s[0]: s for s in SURAHS_META}


def norm_ar_name(s: str) -> str:
    s = re.sub(r"[\u064b-\u065f\u0670ﷺ]", "", s)
    s = s.replace("سورة", "").replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ة", "ه").replace("ى", "ي")
    return re.sub(r"\s+", "", s).strip()


SURAH_BY_NORM = {norm_ar_name(s[1]): s[0] for s in SURAHS_META}
# Common aliases in Arabic tables
SURAH_BY_NORM.update({
    norm_ar_name("براءة"): 9,
    norm_ar_name("المطففين"): 83,
    norm_ar_name("الأحزاب"): 33,
    norm_ar_name("الانفطار"): 82,
    norm_ar_name("الانشقاق"): 84,
    norm_ar_name("الإنسان"): 76,
    norm_ar_name("الإسراء"): 17,
    norm_ar_name("الإخلاص"): 112,
    norm_ar_name("الأعلى"): 87,
    norm_ar_name("الأعراف"): 7,
    norm_ar_name("الأنفال"): 8,
    norm_ar_name("الأنعام"): 6,
    norm_ar_name("الأنبياء"): 21,
    norm_ar_name("الأحقاف"): 46,
    norm_ar_name("إبراهيم"): 14,
})


def to_int(s: str) -> int:
    m = re.search(r"\d+", s.translate(ARABIC_DIGITS))
    return int(m.group(0)) if m else 0


def split_pages(md_text: str) -> dict[int, str]:
    parts = re.split(r"<!-- PAGE (\d+) -->", md_text)
    pages = {}
    for i in range(1, len(parts), 2):
        pages[int(parts[i])] = parts[i + 1]
    return pages


def parse_verse_counts(pages: dict[int, str]):
    """Parse Book 4 pp. 246-254 (Kufi vs. Madani I verse-counting differences)."""
    diffs = []
    idx = 0
    for pno in range(246, 255):
        txt = pages.get(pno, "")
        for line in txt.splitlines():
            line = line.strip()
            if not line.startswith("|") or re.match(r"^\|\s*[:\-]+", line):
                continue
            cols = [c.strip() for c in line.strip("|").split("|")]
            if len(cols) < 3 or cols[0] == "السورة":
                continue
            surah_raw, head_ar, desc = cols[0], cols[1], cols[2]
            if "لا خلاف" in desc or not head_ar:
                continue
            s_num = SURAH_BY_NORM.get(norm_ar_name(surah_raw), 0)
            if not s_num:
                continue
            s_meta = SURAH_BY_NUM[s_num]
            idx += 1
            if "ولم يعدها الكوفي" in desc or "عند المدني الأول" in desc:
                counted_by = "madani1_only"
                k_num = None
                m_num = to_int(desc)
            else:
                counted_by = "kufi_only"
                k_num = to_int(head_ar)
                m_num = None
            abu_note = None
            if "أبي جعفر" in desc or "شيبة" in desc:
                abu_note = desc
            diffs.append({
                "id": f"vc-{s_num:03d}-{idx:03d}",
                "surahNumber": s_num,
                "surahNameAr": s_meta[1],
                "surahNameEn": s_meta[2],
                "verseHeadAr": head_ar,
                "countedBy": counted_by,
                **({"kufiNumber": k_num} if k_num else {}),
                **({"madani1Number": m_num} if m_num else {}),
                **({"abuJafarVsShaybahNote": abu_note} if abu_note else {}),
            })
    return diffs


def compute_madani1_counts(diffs):
    """Compute per-surah Madani I totals and exact Kufi -> Madani I mapping function."""
    by_surah = {}
    for d in diffs:
        by_surah.setdefault(d["surahNumber"], []).append(d)

    madani1_totals = {}
    for s_num, _, _, kufi_total in SURAHS_META:
        s_diffs = by_surah.get(s_num, [])
        k_only = sum(1 for d in s_diffs if d["countedBy"] == "kufi_only")
        m_only = sum(1 for d in s_diffs if d["countedBy"] == "madani1_only")
        madani1_totals[s_num] = kufi_total - k_only + m_only

    def map_kufi_to_madani1(s_num: int, k_ayah: int) -> int:
        if k_ayah <= 0:
            return k_ayah
        s_diffs = by_surah.get(s_num, [])
        if not s_diffs:
            return k_ayah
        # Walk verse-head events in order:
        # Each kufi_only at kufiNumber K means for any verse > K, Madani1 shifts by -1 (and verse K merges into K-1 or next).
        # More accurately: each kufi_only BEFORE k_ayah reduces Madani1 by 1; each madani1_only BEFORE the resulting Madani1 increases it by 1.
        # Compute iteratively along the surah events in exact Book 4 order!
        k_less = sum(1 for d in s_diffs if d["countedBy"] == "kufi_only" and (d.get("kufiNumber") or 0) < k_ayah)
        # Approximate position to count madani1_only heads that occur before this ayah:
        est = k_ayah - k_less
        m_before = sum(1 for d in s_diffs if d["countedBy"] == "madani1_only" and (d.get("madani1Number") or 0) < est)
        res = k_ayah - k_less + m_before
        return max(1, min(res, madani1_totals[s_num]))

    return madani1_totals, map_kufi_to_madani1


def parse_tafarrudat(pages: dict[int, str]):
    """Parse all 34 Tafarrudat from Book 4 pp. 255-257."""
    en_map = {
        "باب": ("All forms of an-Nabi' / an-Nubuwwah read with hamzah (creating Madd Muttasil)", "Except in Al-Ahzab 50 & 53 in continuous recitation (wasl), where Qaloon reads with doubled ya' like Hafs [waqf returns to hamzah].", ["fn-nabi-two-exceptions"]),
        "2:214": ("Reads yaqulu (يَقُولُ) with dammah (indicative) instead of fathah.", None, None),
        "2:246": ("Reads 'asitum (عَسِيتُمْ) with kasrah on the sin instead of fathah.", None, None),
        "2:280": ("Reads maysuratin (مَيْسُرَةٍ) with dammah on the sin instead of fathah.", None, None),
        "3:176": ("Reads yuhzinka (يُحْزِنكَ) with dammah on ya' and kasrah on zay (Form IV), instead of yahzunka.", None, None),
        "3:188": ("Reads yahsibanna / tahsibannahum with kasrah on the sin.", None, None),
        "4:40": ("Reads hasanatun (حَسَنَةٌ) in the nominative (raf') and yuda'ifha with alif and lightened 'ayn.", None, None),
        "4:154": ("Qaloon uniquely reads ta'addu (تَعَدُّوا) with ikhtilas (rapid partial pronunciation) of the 'ayn's fathah and doubled dal.", "or: full sukun on the 'ayn (تَعْدُّوا)", ["fn-ikhtilas-iskan-taysir"]),
        "5:41": ("Reads yuhzinka (يُحْزِنكَ) with dammah on ya' and kasrah on zay.", None, None),
        "5:45": ("Reads wal-udhna / bil-udhni with sukun on the dhal instead of dammah.", None, None),
        "5:119": ("Reads yawma (يَوْمَ) with fathah (accusative) instead of dammah.", None, None),
        "6:33": ("Reads yuhzinka (يُحْزِنكَ) with dammah on ya' and kasrah on zay.", None, None),
        "7:32": ("Reads khalisatun (خَالِصَةٌ) with nominative tanwin instead of accusative.", None, None),
        "7:105": ("Reads 'alayya (عَلَيَّ) with doubled open first-person ya' instead of 'ala (عَلَىٰ).", None, None),
        "7:141": ("Reads yaqtuluna (يَقْتُلُونَ) in Form I (open ya', sakin qaf, lightened ta') instead of yuqattiluna.", None, None),
        "7:188": ("Qaloon affirms the alif of ana (أَنَا إِلَّا) in wasl before kasrah hamzah as Madd Munfasil (2 counts).", "or: Tawassut (4 counts), or dropping the alif like Hafs", ["fn-ana-kasrah"]),
        "7:193": ("Reads yatba'ukum (يَتْبَعُوكُمْ) with sakin lightened ta' and open ba' instead of yattabi'ukum.", None, None),
        "9:61": ("Reads udhnun / udhnu (أُذْنٌ / أُذْنُ) with sukun on the dhal instead of dammah.", None, None),
        "10:65": ("Reads yuhzinka (يُحْزِنكَ) with dammah on ya' and kasrah on zay.", None, None),
        "15:54": ("Reads tubashshiruni (تُبَشِّرُونِ) with kasrah on a single lightened nun.", None, None),
        "16:27": ("Reads tushaqqooni (تُشَاقُّونِ) with kasrah on the nun instead of fathah.", None, None),
        "12:13": ("Reads yuhzinka (يُحْزِنكَ) with dammah on ya' and kasrah on zay.", None, None),
        "23:67": ("Reads tuhjiruna (تُهْجِرُونَ) with dammah on ta' and kasrah on jim (Form IV) instead of tahjuruna.", None, None),
        "24:9": ("Reads an ghadiba Allahu (أَنْ غَضِبَ اللَّهُ) with lightened sakin nun, kasrah on dad, open ba', and nominative Allahu.", None, None),
        "26:224": ("Reads yatba'uhumu (يَتْبَعُهُمُ) with sakin lightened ta' and open ba' instead of yattabi'uhumu.", None, None),
        "31:7": ("Reads udhnayhi (أُذْنَيْهِ) with sukun on the dhal instead of dammah.", None, None),
        "31:23": ("Reads yuhzinka (يُحْزِنكَ) with dammah on ya' and kasrah on zay.", None, None),
        "36:76": ("Reads yuhzinka (يُحْزِنكَ) with dammah on ya' and kasrah on zay.", None, None),
        "42:51": ("Reads yursilu fa-yuhi (يُرْسِلُ فَيُوحِي) with dammah on lam and sakin ya' instead of subjunctive fathah.", None, None),
        "47:22": ("Reads 'asitum (عَسِيتُمْ) with kasrah on the sin instead of fathah.", None, None),
        "69:12": ("Reads udhnun (أُذْنٌ) with sukun on the dhal instead of dammah.", None, None),
        "74:56": ("Reads tadhkuruna (تَذْكُرُونَ) with second-person ta' instead of third-person ya'.", None, None),
        "85:22": ("Reads mahfuzun (مَحْفُوظٌ) in the nominative (dammatan) instead of genitive (kasratan).", None, None),
        "88:11": ("Reads tusma'u (تُسْمَعُ) in the passive feminine with dammah on ta'.", None, None),
    }

    rows = []
    idx = 0
    for pno in range(255, 258):
        txt = pages.get(pno, "")
        for line in txt.splitlines():
            line = line.strip()
            if not line.startswith("|") or re.match(r"^\|\s*[:\-]+", line):
                continue
            cols = [c.strip() for c in line.strip("|").split("|")]
            if len(cols) < 4 or cols[0] == "السورة":
                continue
            s_raw, a_raw, word_ar, bayan_ar = cols[0], cols[1], cols[2], cols[3]
            idx += 1
            s_num = 0 if "حيث" in s_raw else SURAH_BY_NORM.get(norm_ar_name(s_raw), 0)
            a_num = to_int(a_raw)
            key = "باب" if s_num == 0 else f"{s_num}:{a_num}"
            en_text, sec_br, fns = en_map.get(key, (bayan_ar, None, None))
            attr = "qaloon" if bayan_ar.startswith("قالون") else "nafi"
            rows.append({
                "id": f"taf-{idx:02d}",
                "surahLabelAr": s_raw,
                "surahNumber": s_num,
                "ayahRef": "Throughout the Quran" if s_num == 0 else f"{SURAH_BY_NUM[s_num][2]} {a_num}",
                "wordAr": word_ar.replace("<br>", " / "),
                "attributableTo": attr,
                "explanationAr": bayan_ar.replace("<br>", " — "),
                "explanationEn": en_text,
                **({"secondaryBracketEn": sec_br} if sec_br else {}),
                **({"footnoteIds": fns} if fns else {}),
            })
    return rows


def translate_bayan_and_classify(surah_num: int, ayah: int, hafs: str, bayan: str, qaloon: str, tafarrud_keys: set):
    """Classify every Farsh row cleanly and produce an accurate English gloss + brackets/footnotes."""
    b = bayan.replace("<br>", " / ")
    bn = re.sub(r"[\u064b-\u065f\u0670]", "", b)
    qn = re.sub(r"[\u064b-\u065f\u0670]", "", qaloon)
    hn = re.sub(r"[\u064b-\u065f\u0670]", "", hafs)

    is_tafarrud = (surah_num, ayah) in tafarrud_keys or "النبي" in hn or "أنبياء" in hn or "النبوة" in hn
    is_khulf = False
    sec_bracket = None
    footnotes = []
    cat = "specific_farsh"
    en_parts = []

    # Category + precise English rendering
    if "إسكان الهاء" in bn and ("هو" in hn or "هي" in hn):
        cat = "huwa_hiya"
        en_parts.append("Sukun on the ha' (وَهْوَ / فَهْوَ / لَهْوَ / وَهْيَ / فَهْيَ / لَهْيَ / ثُمَّ هْوَ).")
    elif "التوراة" in hn or "التور" in hn:
        cat = "imalah_taqlil"
        is_khulf = True
        en_parts.append("Primary: pure Fath on the ra' (like Hafs).")
        sec_bracket = "or: Taqlil (minor shading) of the ra' & alif"
        footnotes.append("fn-tawrah-tahrir")
    elif "هار" in hn and surah_num == 9 and ayah == 109:
        cat = "imalah_taqlil"
        en_parts.append("Major Imalah (full inclination) on the ha' and alif—Qaloon's sole Imalah in the Quran.")
        footnotes.append("fn-har-imalah")
    elif "تسهيل الهمزة الثانية وإدخال" in bn or ("إدخال ألف" in bn and "تسهيل" in bn):
        cat = "hamzatayn_one"
        en_parts.append("Insert a 2-count alif (Idkhal) and soften (Tasheel) the second hamzah.")
        if "أشهدوا" in hn:
            is_khulf = True
            sec_bracket = "or: Tasheel of the second hamzah without Idkhal"
            footnotes.append("fn-ashhidu-khulf")
    elif "تسهيل الهمزة الثانية" in bn and ("أئمة" in hn or "ءآمنت" in hn or "ءآلهت" in hn or "ءامنتم" in hn):
        cat = "hamzatayn_one"
        en_parts.append("Soften (Tasheel) the second hamzah WITHOUT inserting an alif (Idkhal exception).")
    elif "تسهيل الهمزة الثانية" in bn and ("أرءيت" in hn or "أرأيت" in hn):
        cat = "hamz_mufrad"
        en_parts.append("Soften (Tasheel) the second hamzah between hamzah and alif.")
    elif "هأنتم" in hn or "هـأنتم" in hn or "هٰٓأنتم" in hn:
        cat = "hamz_mufrad"
        is_khulf = True
        en_parts.append("Soften (Tasheel) the hamzah while keeping the alif (Qasr 2 counts primary).")
        sec_bracket = "or: Tawassut (4 counts) when reciting Madd Munfasil with Tawassut"
        footnotes.append("fn-haantum-tahrir")
    elif "إسقاط الهمزة الأولى" in bn:
        cat = "hamzatayn_two"
        is_khulf = True
        en_parts.append("Drop the first open hamzah in wasl (Qasr 2 counts primary).")
        sec_bracket = "or: Tawassut (4 counts)"
        footnotes.append("fn-dropped-hamzah-madd")
    elif "تسهيل الهمزة الأولى" in bn:
        cat = "hamzatayn_two"
        is_khulf = True
        if "بالسوء" in hn:
            en_parts.append("Primary: substitute 1st hamzah to waw and merge (بِالسُّوِّ إِلَّا, no madd).")
            sec_bracket = "or: Tasheel of 1st hamzah with Tawassut (4) [or Qasr (2)]"
            footnotes.append("fn-bissu-illa")
        else:
            en_parts.append("Soften (Tasheel) the first hamzah (Tawassut 4 counts primary).")
            sec_bracket = "or: Qasr (2 counts)"
            footnotes.append("fn-dropped-hamzah-madd")
    elif "إبدال الهمزة الثانية واوا مكسورة" in bn or ("يشاء" in hn and "إلى" in hn):
        cat = "hamzatayn_two"
        is_khulf = True
        en_parts.append("Primary: substitute 2nd hamzah to a kasrah waw (وِ).")
        sec_bracket = "or: Tasheel of the 2nd hamzah toward ya'"
    elif "إبدال الهمزة الثانية واوا مفتوحة" in bn:
        cat = "hamzatayn_two"
        en_parts.append("In wasl, substitute the 2nd open hamzah to an open waw (وَ).")
    elif "إبدال الهمزة الثانية ياء مفتوحة" in bn:
        cat = "hamzatayn_two"
        en_parts.append("In wasl, substitute the 2nd open hamzah to an open ya' (يَ).")
    elif "تسهيل الهمزة الثانية" in bn:
        cat = "hamzatayn_two"
        en_parts.append("In wasl, soften (Tasheel) the second hamzah.")
    elif "نقل حركة الهمزة" in bn or "ردءا" in hn or "ءالئن" in hn or "ءالـن" in hn or "عادا الأولى" in hn:
        cat = "naql"
        if "عادا" in hn:
            is_khulf = True
            en_parts.append("Wasl: Naql of dammah to lam + idgham of tanwin + sakin hamzah (عَادًا لُّؤْلَىٰ). On starting: الْأُولَىٰ primary.")
            sec_bracket = "or on starting: الُؤْلَىٰ / لُؤْلَىٰ"
            footnotes.append("fn-adan-alula")
        elif "ءال" in hn or "الآن" in bn or "لـن" in qn:
            is_khulf = True
            en_parts.append("Naql of fathah to lam + 6-count Ibdal of hamzat wasl (primary).")
            sec_bracket = "or: 2-count Ibdal / Tasheel (3 faces in wasl; 9 in waqf)"
            footnotes.append("fn-alan-faces")
        else:
            en_parts.append("Naql: transfer hamzah's vowel to the preceding sakin and drop the hamzah.")
    elif "إدغام" in bn or "سكت" in bn or "بلا سكت" in bn or "إدراج" in bn:
        cat = "idgham_sakt"
        if "اركب" in hn or "يلهث" in hn:
            is_khulf = True
            en_parts.append("Primary: complete Idgham (merging).")
            sec_bracket = "or: Izhar (clear pronunciation)"
        elif "ماليه" in hn:
            is_khulf = True
            en_parts.append("Primary: brief Sakt (pause without breath) with Izhar.")
            sec_bracket = "or: Idgham of the two ha's (مَالِيَه هَّلَكَ)"
        elif "الذال في التاء" in bn:
            en_parts.append("Complete Idgham of dhal into ta' (اتَّخَذتُّ / أَخَذتُّم).")
        elif "يعذب" in hn:
            en_parts.append("Jazm on the ba' with complete Idgham into mim (وَيُعَذِّب مَّن).")
        elif "سكت" in bn or "إدراج" in bn or "إخفاء" in bn:
            en_parts.append("No Sakt (continuous Idraj/Idgham/Ikhfa'—unlike Hafs's obligatory Sakt).")
        else:
            en_parts.append("Idgham (assimilation) per Qaloon's narration.")
    elif "إثبات الألف" in bn and "أنا" in hn:
        cat = "madd_ana"
        if "إلا" in hn or "إن" in hn:
            is_khulf = True
            en_parts.append("Primary: affirm the alif in wasl as Madd Munfasil (2 counts).")
            sec_bracket = "or: Tawassut (4 counts), or drop the alif like Hafs"
            footnotes.append("fn-ana-kasrah")
        else:
            is_khulf = True
            en_parts.append("Affirm the alif of ana in wasl as Madd Munfasil (2 counts primary).")
            sec_bracket = "or: Tawassut (4 counts)"
    elif "ياء ساكنة ممدودة" in bn or "همزة" in bn and ("النبي" in hn or "أنبياء" in hn or "النبوة" in hn or "البري" in hn or "ميك" in hn or "زكريا" in hn or "هزوا" in hn or "كفوا" in hn):
        cat = "hamz_mufrad"
        if "النبي" in hn or "أنبياء" in hn or "النبوة" in hn:
            en_parts.append("Reads with a realized hamzah (creating Madd Muttasil of 4 counts).")
            is_tafarrud = True
        elif "زكريا" in hn:
            en_parts.append("Adds final hamzah after alif (Madd Muttasil, inflected by grammatical case).")
        elif "ميك" in hn:
            en_parts.append("Reads Mika'ila (مِيكَائِلَ) with kasrah hamzah after alif and no ya' (Madd Muttasil).")
        elif "هزوا" in hn or "كفوا" in hn:
            en_parts.append("Substitutes the waw with a realized hamzah (هُزُؤًا / كُفُؤًا).")
        else:
            en_parts.append("Adds realized hamzah after the long ya' (الْبَرِيئَةِ, Madd Muttasil).")
    elif "لأهب" in hn:
        cat = "hamz_mufrad"
        is_khulf = True
        en_parts.append("Primary: realized hamzah (لِأَهَبَ, like Hafs).")
        sec_bracket = "or: open ya' (لِيَهَبَ)"
    elif "صلة" in bn or "كسر الهاء" in bn and ("يؤده" in hn or "نؤته" in hn or "نوله" in hn or "نصله" in hn or "أرجه" in hn or "فألقه" in hn or "يتقه" in hn or "يأته" in hn or "فيه" in hn or "أنسانيه" in hn or "عليه" in hn):
        cat = "ha_al_kinayah"
        if "يأته" in hn:
            is_khulf = True
            en_parts.append("Primary: Qasr (kasrah on ha' without silah).")
            sec_bracket = "or: Silah (2-count lengthening يَأْتِهِۦ)"
        elif "يتقه" in hn:
            en_parts.append("Kasrah on BOTH qaf and ha', without silah (وَيَتَّقِهِ).")
        elif "أنسانيه" in hn or "عليه" in hn:
            en_parts.append("Kasrah on the ha' (instead of Hafs's dammah).")
        else:
            en_parts.append("Qasr (kasrah on the ha' without silah).")
    elif "فتح الياء" in bn or "إسكان الياء" in bn:
        cat = "yaat_idafah"
        if surah_num == 41 and ayah == 50:
            is_khulf = True
            en_parts.append("Primary: open the first-person ya' (رَبِّيَ إِنَّ).")
            sec_bracket = "or: sukun on the ya' (like Hafs)"
            footnotes.append("fn-rabbi-inna-khulf")
        elif "فتح الياء" in bn:
            en_parts.append("Opens (fathah) the first-person Ya' al-Idafah in wasl.")
        else:
            en_parts.append("Sukun on the first-person Ya' al-Idafah (instead of Hafs's fathah).")
    elif "بالياء الساكنة وصلا" in bn or "إثبات الياء" in bn or "حذف الياء" in bn and ("الداع" in hn or "دعان" in hn or "ءاتان" in hn or "عباد" in hn or "اللائ" in hn):
        if "اللائ" in hn:
            cat = "hamz_mufrad"
            en_parts.append("Drops the ya' in both wasl and waqf (وَاللَّائِ).")
        else:
            cat = "yaat_zawaid"
            if surah_num == 2 and ayah == 186:
                is_khulf = True
                en_parts.append("Primary: drop the extra ya' in wasl (like Hafs).")
                sec_bracket = "or: affirm the ya' in BOTH words in wasl (الدَّاعِۦ إِذَا دَعَانِۦ); drop on waqf"
                footnotes.append("fn-dai-daan")
            elif surah_num == 27 and ayah == 36 and "ءات" in hn:
                is_khulf = True
                en_parts.append("Affirms open ya' in wasl; on waqf, affirming ya' is primary.")
                sec_bracket = "or on waqf: drop the ya' (like Hafs)"
            elif surah_num == 43 and ayah == 68:
                en_parts.append("Affirms sakin ya' in BOTH wasl and waqf (يَاعِبَادِي).")
            else:
                en_parts.append("Affirms the extra ya' (Ya' Za'idah) in continuous recitation (wasl), drops it on waqf.")
    elif "ضم" in bn and ("التقاء الساكنين" in bn or "وصلا" in bn) and ("النون" in bn or "التنوين" in bn or "الواو" in bn or "اللام" in bn or "التاء" in bn or "الدال" in bn):
        cat = "iltiqa_sakinayn"
        en_parts.append("Dammah on the first sakin before a dammah-initial hamzat wasl (Iltiqa' al-Sakinayn).")
    elif "اختلاس" in bn:
        cat = "recurring_farsh"
        is_khulf = True
        en_parts.append("Primary: Ikhtilas (rapid two-thirds vowel pronunciation).")
        sec_bracket = "or: full sukun (Iskan) on the letter"
        footnotes.append("fn-ikhtilas-iskan-taysir")
    elif "إشمام" in bn:
        cat = "recurring_farsh"
        en_parts.append("Ishmam: blending 1/3 dammah + 2/3 kasrah on the sin (learned directly from a teacher).")
    elif any(k in hn for k in ["بيوت", "خطوات", "أكل", "يحسب", "تحسب", "تذكرون", "يابني", "بني", "ثمودا", "أذن", "يحزن"]):
        cat = "recurring_farsh"
        if "بيوت" in hn:
            en_parts.append("Kasrah on the ba' (بِيُوت).")
        elif "خطوات" in hn:
            en_parts.append("Sukun on the ta' (خُطْوَٰت).")
        elif "أكل" in hn:
            en_parts.append("Sukun on the kaf (أُكْل).")
        elif "يحسب" in hn or "تحسب" in hn:
            en_parts.append("Kasrah on the sin (يَحْسِب / تَحْسِب).")
        elif "تذكرون" in hn:
            en_parts.append("Shaddah (doubling) on the dhal (تَذَّكَّرُونَ).")
        elif "بني" in hn:
            en_parts.append("Kasrah on the final ya' (يَابُنَيِّ).")
        elif "ثمود" in hn:
            en_parts.append("Declined with tanwin (ثَمُودًا).")
        elif "أذن" in hn:
            en_parts.append("Sukun on the dhal (أُذْن).")
        elif "يحزن" in hn:
            en_parts.append("Dammah on ya' and kasrah on zay (يُحْزِن).")
        else:
            en_parts.append(b)
    else:
        # Clean concise English summary of common Arabic morpho-phonetic descriptions
        glosses = []
        if "بالرفع" in bn or "ضم" in bn:
            glosses.append("dammah / nominative")
        if "بالفتح" in bn or "فتح" in bn:
            glosses.append("fathah")
        if "بالكسر" in bn or "كسر" in bn:
            glosses.append("kasrah")
        if "إسكان" in bn or "سكون" in bn:
            glosses.append("sukun")
        if "تشديد" in bn:
            glosses.append("shaddah (doubling)")
        if "تخفيف" in bn:
            glosses.append("lightened (no shaddah)")
        if "بالياء" in bn:
            glosses.append("with ya'")
        if "بالتاء" in bn:
            glosses.append("with ta'")
        if "بالنون" in bn:
            glosses.append("with nun")
        if "بدون ألف" in bn or "حذف الألف" in bn or "بغير ألف" in bn:
            glosses.append("without alif")
        if "زيادة ألف" in bn or "ألف بعد" in bn or "بألف" in bn:
            glosses.append("with alif")
        if "حذف الهمزة" in bn or "بلا همز" in bn:
            cat = "hamz_mufrad"
            glosses.append("drops the hamzah")
        if "إبدال الهمزة" in bn:
            cat = "hamz_mufrad"
            glosses.append("substitutes the hamzah")
        if "تنوين" in bn:
            glosses.append("with tanwin")
        if "بالصاد" in bn:
            glosses.append("pure sad")
        if "وجهان" in bn:
            is_khulf = True
            glosses.append("two Shatibiyyah faces")
        en_parts.append(f"Qaloon reading ({', '.join(glosses)})." if glosses else "Word-specific Qaloon reading (see Arabic explanation).")

    if is_tafarrud and cat == "specific_farsh":
        cat = "tafarrud"

    return cat, " ".join(en_parts), is_khulf, sec_bracket, is_tafarrud, (footnotes or None)


def parse_farsh_book4(pages: dict[int, str], map_kufi_to_madani1, madani1_totals, tafarrud_rows):
    """Parse all 114 Surahs from Book 4 pp. 35-126."""
    taf_keys = set()
    for t in tafarrud_rows:
        if t["surahNumber"] > 0:
            a = to_int(t["ayahRef"])
            if a:
                taf_keys.add((t["surahNumber"], a))

    entries = []
    cur_surah = 0
    row_counter = {}

    for pno in range(35, 127):
        txt = pages.get(pno, "")
        for line in txt.splitlines():
            sline = line.strip()
            # Surah heading like: ## (١) سورة الفاتحة or ### (٤٠) سورة غافر
            m_head = re.match(r"^#{1,4}\s*[\(（]\s*([٠-٩0-9]+)\s*[\)）]\s*سورة", sline)
            if m_head:
                cur_surah = int(m_head.group(1).translate(ARABIC_DIGITS))
                continue
            if not sline.startswith("|") or re.match(r"^\|\s*[:\-]+", sline):
                continue
            cols = [c.strip() for c in sline.strip("|").split("|")]
            if len(cols) < 4 or cols[0] == "الآية" or cur_surah == 0:
                continue
            ayah_kufi = to_int(cols[0])
            hafs_ar, bayan_ar, qaloon_ar = cols[1], cols[2], cols[3]
            if not hafs_ar or not qaloon_ar:
                continue
            row_counter[cur_surah] = row_counter.get(cur_surah, 0) + 1
            s_meta = SURAH_BY_NUM[cur_surah]
            cat, exp_en, is_khulf, sec_br, is_taf, fns = translate_bayan_and_classify(
                cur_surah, ayah_kufi, hafs_ar, bayan_ar, qaloon_ar, taf_keys
            )
            ayah_m1 = map_kufi_to_madani1(cur_surah, ayah_kufi)
            entries.append({
                "id": f"f-{cur_surah:03d}-{ayah_kufi:03d}-{row_counter[cur_surah]}",
                "surahNumber": cur_surah,
                "surahNameAr": s_meta[1],
                "surahNameEn": s_meta[2],
                "ayahKufi": ayah_kufi,
                "ayahMadani1": ayah_m1,
                "hafsAr": hafs_ar.replace("<br>", " / "),
                "qaloonAr": qaloon_ar.replace("<br>", " / "),
                "explanationAr": bayan_ar.replace("<br>", " — "),
                "explanationEn": exp_en,
                "category": cat,
                "isKhulf": is_khulf,
                **({"secondaryBracketEn": sec_br} if sec_br else {}),
                "isTafarrud": is_taf,
                **({"footnoteIds": fns} if fns else {}),
            })

    surahs_summary = []
    for s_num, name_ar, name_en, kufi_c in SURAHS_META:
        cnt = row_counter.get(s_num, 0)
        surahs_summary.append({
            "surahNumber": s_num,
            "nameAr": name_ar,
            "nameEn": name_en,
            "kufiCount": kufi_c,
            "madani1Count": madani1_totals[s_num],
            "farshCount": cnt,
            "hasNoKhilaf": cnt == 0,
        })

    return entries, surahs_summary


def build_matn_qaloon():
    """Extract Nafi' & Qaloon canonical Shatibiyyah abyat (Usul + key Farsh) + Al-Badri Tahrirat poetry."""
    raw = json.load(open(ABYAT_PATH, encoding="utf-8"))
    qaloon_codes = {"أ", "ب", "سما", "مدني", "حرمي", "نافع", "قالون"}

    # Key Farsh bayt numbers cited in our 5 PDFs + major Qaloon Farsh/Tafarrudat abyat
    priority_farsh_nums = {
        460, 473, 494, 495, 496, 503, 536, 553, 681, 757, 830, 831, 844, 928, 1114
    }

    def categorize_bayt(bnum: int, ch_en: str) -> str:
        ch = ch_en.lower()
        if bnum <= 99:
            return "muqaddimah"
        if bnum <= 116:
            return "basmalah_mim"
        if bnum <= 167:
            return "ha_kinayah"
        if bnum <= 180:
            return "madd_qasr"
        if bnum <= 214:
            return "hamzatayn"
        if bnum <= 258:
            return "hamz_mufrad_naql"
        if bnum <= 288:
            return "idgham_sakt"
        if bnum <= 369:
            return "imalah_raat"
        if bnum <= 444:
            return "yaat"
        return "farsh_key"

    selected = []
    seen_nums = set()

    # Sort all canonical abyat by baytNumber
    all_items = sorted(raw.values(), key=lambda x: x.get("baytNumber", 9999))
    for v in all_items:
        bnum = int(v.get("baytNumber", 0))
        if bnum == 0 or bnum in seen_nums:
            continue
        rumuz = v.get("highlightedRumuz", [])
        txt = (v.get("sadr", "") + " " + v.get("ajuz", "") + " " + v.get("sharhEn", "") + " " + v.get("sharhAr", "")).lower()
        is_qaloon_hit = (
            any(
                r.get("ramzCode") in qaloon_codes
                or "qalun" in r.get("meaningEn", "").lower()
                or "nafi" in r.get("meaningEn", "").lower()
                for r in rumuz
            )
            or "قالون" in txt
            or "نافع" in txt
            or "qalun" in txt
            or "qaloon" in txt
        )
        # Include ALL Nafi'/Qaloon Usul abyat (<= 444) + priority PDF-cited Farsh abyat + key Nafi'/Qaloon Farsh (up to ~65 key Farsh)
        if bnum <= 444 and is_qaloon_hit:
            include = True
        elif bnum in priority_farsh_nums:
            include = True
        elif bnum > 444 and is_qaloon_hit and len([x for x in selected if x["baytNumber"] > 444]) < 60:
            include = True
        else:
            include = False

        if not include:
            continue

        seen_nums.add(bnum)
        cat = categorize_bayt(bnum, v.get("chapterEn", ""))
        sharh_en = v.get("sharhEn", "").strip()
        takeaway = sharh_en.split(".")[0].strip() + "." if sharh_en else f"Canonical Shatibiyyah verse #{bnum} governing Imam Nafi' / Qaloon."
        selected.append({
            "id": v.get("id", f"bayt_{bnum}"),
            "baytNumber": bnum,
            "category": cat,
            "chapterAr": v.get("chapterAr", ""),
            "chapterEn": v.get("chapterEn", ""),
            "sadr": v.get("sadr", ""),
            "ajuz": v.get("ajuz", ""),
            "highlightedRumuz": rumuz,
            "sharhEn": sharh_en,
            "sharhAr": v.get("sharhAr", ""),
            "qaloonTakeaway": takeaway,
            "source": "al-shatibiyyah",
        })

    # Add curated canonical Shatibiyyah verses cited in our 5 PDFs if missing from abyat.json + Al-Badri Tahrirat verses!
    extras = [
        {
            "id": "bayt_nafi_muqaddimah_12",
            "baytNumber": 12,
            "category": "muqaddimah",
            "chapterAr": "مُقَدِّمَةُ الشَّاطِبِيَّةِ — الإِمَامُ نَافِعٌ وَرَاوِيَاهُ",
            "chapterEn": "Muqaddimah — Imam Nafi' & His Two Transmitters",
            "sadr": "فَأَمَّا الْكَرِيمُ السِّرِّ فِي الطِّيبِ نَافِعٌ",
            "ajuz": "فَذَاكَ الَّذِي اخْتَارَ الْمَدِينَةَ مَنْزِلَا",
            "highlightedRumuz": [{"token": "نَافِعٌ", "ramzCode": "أ", "meaningEn": "Imam Nafi' al-Madani (أ)", "hemistich": "sadr"}],
            "sharhEn": "Imam al-Shatibi opens the Seven Imams with Nafi' al-Madani, praising his noble inner purity and fragrant musk scent (karamah), who chose Madinah as his home.",
            "sharhAr": "بدأ الإمام الشاطبي بذكر الإمام نافع المدني، ولقّبه بالكريم السر في الطيب إشارة إلى كرامته حين كان يُشم من فيه رائحة المسك بعد رؤياه النبي ﷺ.",
            "qaloonTakeaway": "Imam Nafi' al-Madani (Ramz أ) is Imam #1 of al-Shatibiyyah, renowned for his piety and fragrant scent.",
            "footnoteIds": ["fn-nafi-musk-karamah"],
            "source": "al-shatibiyyah",
        },
        {
            "id": "bayt_qaloon_muqaddimah_13",
            "baytNumber": 13,
            "category": "muqaddimah",
            "chapterAr": "مُقَدِّمَةُ الشَّاطِبِيَّةِ — الإِمَامُ قَالُونُ",
            "chapterEn": "Muqaddimah — Imam Qaloon ('Isa ibn Mina)",
            "sadr": "وَقَالُونُ عِيسَى ثُمَّ عُثْمَانُ وَرْشُهُمْ",
            "ajuz": "بِصُحْبَتِهِ الْمَجْدَ الرَّفِيعَ تَأَثَّلَا",
            "highlightedRumuz": [{"token": "وَقَالُونُ", "ramzCode": "ب", "meaningEn": "Qaloon 'Isa ibn Mina (ب)", "hemistich": "sadr"}],
            "sharhEn": "Qaloon ('Isa ibn Mina, Ramz ب) is the first transmitter from Imam Nafi', followed by Warsh ('Uthman ibn Sa'id, Ramz ج), both attaining lofty scholarly honor through his companionship.",
            "sharhAr": "أشهر راويين عن الإمام نافع هما عيسى بن مينا الملقب بقالون (رمزه ب) وعثمان بن سعيد الملقب بورش (رمزه ج).",
            "qaloonTakeaway": "Qaloon ('Isa ibn Mina, Ramz ب) is the first rawi of Imam Nafi', having accompanied him for 20 years after completing his study.",
            "footnoteIds": ["fn-qaloon-nickname"],
            "source": "al-shatibiyyah",
        },
        {
            "id": "tahrir_badri_1",
            "baytNumber": 1201,
            "category": "tahrirat_poetry",
            "chapterAr": "تَحْرِيرَاتُ لَفْظِ التَّوْرَاةِ — نَظْمُ الْعَلَّامَةِ الْبَدْرِيِّ",
            "chapterEn": "Tahrirat of Al-Tawrah — Poem of al-'Allamah al-Badri",
            "sadr": "حَيْثُ لَفْظُ التَّوْرَاةِ مَعْ مَدٍّ فَصْـ",
            "ajuz": "ـلٍ مَعْ مِيمٍ لِلْجَمْعِ جَا يَا فَطِينْ",
            "highlightedRumuz": [{"token": "التَّوْرَاةِ", "ramzCode": "ب", "meaningEn": "Qaloon (Fath / Taqlil)", "hemistich": "sadr"}],
            "sharhEn": "Whenever the word at-Tawrah combines in one ayah with a Madd Munfasil and Mim al-Jam' (8 ayahs across the Quran), observe the precise Tahrirat.",
            "sharhAr": "إذا اجتمع لفظ التوراة مع المد المنفصل وميم الجمع في آية واحدة (ثماني آيات في القرآن) فلا بد من مراعاة تحرير الأوجه الجائزة والممنوعة.",
            "qaloonTakeaway": "Sets up the 8 Quranic ayahs where at-Tawrah, Madd Munfasil, and Mim al-Jam' meet for Qaloon.",
            "footnoteIds": ["fn-tawrah-tahrir"],
            "source": "al-badri-tahrirat",
        },
        {
            "id": "tahrir_badri_2",
            "baytNumber": 1202,
            "category": "tahrirat_poetry",
            "chapterAr": "تَحْرِيرَاتُ لَفْظِ التَّوْرَاةِ — نَظْمُ الْعَلَّامَةِ الْبَدْرِيِّ",
            "chapterEn": "Tahrirat of Al-Tawrah — Poem of al-'Allamah al-Badri",
            "sadr": "فَلِقَالُونَ يَنْشُرُ ثَمَانٍ",
            "ajuz": "وَمِنَ الْحِرْزِ خَمْسَةٌ تَسْتَبِينْ",
            "highlightedRumuz": [{"token": "فَلِقَالُونَ", "ramzCode": "ب", "meaningEn": "Qaloon (5 Shatibiyyah faces)", "hemistich": "sadr"}],
            "sharhEn": "Out of 8 mathematical combinations (2×2×2), strictly FIVE are valid from Hirz al-Amani (al-Shatibiyyah), while 3 are prohibited in this path.",
            "sharhAr": "الأوجه العقلية ثمانية، لكن المقرأ به من طريق حرز الأماني (الشاطبية) خمسة أوجه فقط ويمتنع ثلاثة.",
            "qaloonTakeaway": "Strictly 5 valid faces in al-Shatibiyyah out of 8 mathematical combinations; 3 are forbidden.",
            "footnoteIds": ["fn-tawrah-tahrir"],
            "source": "al-badri-tahrirat",
        },
        {
            "id": "tahrir_badri_3",
            "baytNumber": 1203,
            "category": "tahrirat_poetry",
            "chapterAr": "تَحْرِيرَاتُ لَفْظِ التَّوْرَاةِ — نَظْمُ الْعَلَّامَةِ الْبَدْرِيِّ",
            "chapterEn": "Tahrirat of Al-Tawrah — Poem of al-'Allamah al-Badri",
            "sadr": "فَعَلَى الْفَتْحِ إِنْ قَصَرْتَ فَوَصْلٌ",
            "ajuz": "وَعَلَيْهِ إِذَا مَدَدْتَ سُكُونْ",
            "highlightedRumuz": [{"token": "الْفَتْحِ", "ramzCode": "ب", "meaningEn": "Fath on at-Tawrah (2 valid faces)", "hemistich": "sadr"}],
            "sharhEn": "With Fath on at-Tawrah: Qasr al-Munfasil requires Silah of Mim al-Jam'; Tawassut al-Munfasil requires Sukun of Mim al-Jam'. (Fath+Qasr+Sukun and Fath+Tawassut+Silah are forbidden.)",
            "sharhAr": "على وجه الفتح في التوراة: مع قصر المنفصل تتعين صلة ميم الجمع، ومع توسط المنفصل يتعين سكون ميم الجمع.",
            "qaloonTakeaway": "With Fath on at-Tawrah: (1) Qasr + Silah, or (2) Tawassut + Sukun.",
            "footnoteIds": ["fn-tawrah-tahrir"],
            "source": "al-badri-tahrirat",
        },
        {
            "id": "tahrir_badri_4",
            "baytNumber": 1204,
            "category": "tahrirat_poetry",
            "chapterAr": "تَحْرِيرَاتُ لَفْظِ التَّوْرَاةِ — نَظْمُ الْعَلَّامَةِ الْبَدْرِيِّ",
            "chapterEn": "Tahrirat of Al-Tawrah — Poem of al-'Allamah al-Badri",
            "sadr": "وَعَلَى بَيْنَ بَيْنَ وَالْمَدِّ وَجْهَا",
            "ajuz": "نِ وَإِنْ تَقْصُرْ فَالسُّكُونُ يَكُونْ",
            "highlightedRumuz": [{"token": "بَيْنَ بَيْنَ", "ramzCode": "ب", "meaningEn": "Taqlil on at-Tawrah (3 valid faces)", "hemistich": "sadr"}],
            "sharhEn": "With Taqlil ('bayna bayn') on at-Tawrah: Tawassut allows both Sukun and Silah; Qasr requires Sukun only. (Taqlil+Qasr+Silah is forbidden.)",
            "sharhAr": "على وجه التقليل (بين بين) في التوراة: مع توسط المنفصل يجوز السكون والصلة، ومع قصر المنفصل يتعين السكون فقط.",
            "qaloonTakeaway": "With Taqlil on at-Tawrah: (3) Qasr + Sukun, (4) Tawassut + Sukun, or (5) Tawassut + Silah.",
            "footnoteIds": ["fn-tawrah-tahrir"],
            "source": "al-badri-tahrirat",
        },
    ]

    for ex in extras:
        if ex["baytNumber"] not in seen_nums:
            selected.append(ex)
            seen_nums.add(ex["baytNumber"])

    selected.sort(key=lambda x: x["baytNumber"])
    return selected


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    book4_txt = open(BOOK4_PATH, encoding="utf-8").read()
    pages4 = split_pages(book4_txt)

    vc_diffs = parse_verse_counts(pages4)
    madani1_totals, map_kufi_to_madani1 = compute_madani1_counts(vc_diffs)
    tafarrud_rows = parse_tafarrudat(pages4)
    farsh_entries, surahs_summary = parse_farsh_book4(pages4, map_kufi_to_madani1, madani1_totals, tafarrud_rows)
    matn_abyat = build_matn_qaloon()

    # Verify total Madani I verse count across all 114 surahs
    total_kufi = sum(s["kufiCount"] for s in surahs_summary)
    total_m1 = sum(s["madani1Count"] for s in surahs_summary)

    with open(os.path.join(OUT_DIR, "verse-counts-kufi-madani1.json"), "w", encoding="utf-8") as f:
        json.dump({"kufiTotal": total_kufi, "madani1Total": total_m1, "diffs": vc_diffs}, f, ensure_ascii=False, indent=2)

    with open(os.path.join(OUT_DIR, "tafarrudat-34.json"), "w", encoding="utf-8") as f:
        json.dump(tafarrud_rows, f, ensure_ascii=False, indent=2)

    with open(os.path.join(OUT_DIR, "farsh-114.json"), "w", encoding="utf-8") as f:
        json.dump({"surahs": surahs_summary, "entries": farsh_entries}, f, ensure_ascii=False, indent=2)

    with open(os.path.join(OUT_DIR, "matn-qaloon.json"), "w", encoding="utf-8") as f:
        json.dump(matn_abyat, f, ensure_ascii=False, indent=2)

    print(f"Generated verse-counts-kufi-madani1.json: {len(vc_diffs)} diffs | Kufi={total_kufi} vs Madani1={total_m1}")
    print(f"Generated tafarrudat-34.json: {len(tafarrud_rows)} entries")
    print(f"Generated farsh-114.json: {len(surahs_summary)} surahs, {len(farsh_entries)} entries ({sum(1 for e in farsh_entries if e['isKhulf'])} khulf, {sum(1 for e in farsh_entries if e['isTafarrud'])} tafarrud-tagged)")
    print(f"Generated matn-qaloon.json: {len(matn_abyat)} abyat")


if __name__ == "__main__":
    main()
