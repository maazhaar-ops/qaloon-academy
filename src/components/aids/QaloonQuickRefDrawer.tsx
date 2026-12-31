'use client';

import { useState } from 'react';
import { BookMarked, Compass, Sparkles, X } from 'lucide-react';
import { useCourseStore } from '@/store/use-course-store';
import { QALOON_DIACRITIC_LEGEND } from '@/data/recitation-guide';

const QALOON_RUMUZ_CARDS = [
  { code: 'أ', label: 'Imam Nafi\' al-Madani', detail: 'Both Qaloon & Warsh (when alone or in any group word).' },
  { code: 'ب', label: 'Imam Qaloon (\'Isa ibn Mina)', detail: 'Qaloon specifically whenever he differs from Warsh.' },
  { code: 'ج', label: 'Imam Warsh (\'Uthman)', detail: 'Warsh specifically — NOT applied to Qaloon!' },
  { code: 'سما', label: 'Ahlu Sama', detail: 'Nafi\' + Ibn Kathir + Abu \'Amr (includes Qaloon).' },
  { code: 'حرمي', label: 'Haramiyy (Two Sanctuaries)', detail: 'Nafi\' (Madinah) + Ibn Kathir (Makkah) — includes Qaloon.' },
  { code: 'مدني', label: 'Madani / Nafi\' Consensus', detail: 'Points to the Madinan school of Imam Nafi\'.' },
];

const MUQADDAM_CHEAT = [
  { rule: 'Mim al-Jam\'', primary: 'Sukun (عَلَيْهِمْ)', secondary: '[Silah: 2-count waw, or 2/4 before hamzah]' },
  { rule: 'Madd Munfasil', primary: 'Qasr — 2 counts', secondary: '[Tawassut — 4 counts]' },
  { rule: 'Madd Muttasil', primary: 'Strictly 4 counts', secondary: 'Single face in al-Shatibiyyah' },
  { rule: 'أَنَا before إِ (e.g. 7:188)', primary: 'Affirm alif (2 counts)', secondary: '[4 counts on Tawassut, or drop alif like Hafs]' },
  { rule: 'يَأْتِهِ [20:75]', primary: 'Qasr (short kasrah)', secondary: '[Silah: يَأْتِهِۦ]' },
  { rule: 'أَشَهِدُوا [43:19]', primary: 'Idkhal + Tasheel (أَٰو۬شْهِدُوا)', secondary: '[Tasheel without Idkhal: أَو۬شْهِدُوا]' },
  { rule: 'Open+Open (جَا أَمْرُنَا)', primary: 'Drop 1st + 2 counts', secondary: '[or 4 counts — Taysir preference footnoted]' },
  { rule: 'بِالسُّوءِ إِلَّا [12:53]', primary: 'Ibdal + Idgham (بِالسُّوِّ إِلَّا)', secondary: '[Tasheel of 1st hamzah (4 or 2)]' },
  { rule: 'Damm+Kasr (يَشَاءُ إِلَىٰ)', primary: 'Ibdal to kasrah waw (وِلَىٰ)', secondary: '[Tasheel of 2nd toward ya\']' },
  { rule: 'ءَالْـَٔانَ [10:51, 91]', primary: '6-count Ibdal (after Naql)', secondary: '[2-count Ibdal, or Tasheel]' },
  { rule: 'التَّوْرَاةَ (all 18 places)', primary: 'Pure Fath', secondary: '[Taqlil — 5 valid / 3 forbidden Tahrir]' },
  { rule: 'فَنِع۪مَّا / تَع۬دُّوا / يَه۬دِّي / يَخ۬صِّمُونَ', primary: 'Ikhtilas (2/3 vowel)', secondary: '[Full Sukun (Iskan)]' },
  { rule: 'رَبِّي إِنَّ [41:50]', primary: 'Fath (رَبِّيَ إِنَّ)', secondary: '[Sukun (رَبِّي إِنَّ)]' },
  { rule: 'الدَّاعِ إِذَا دَعَانِ [2:186]', primary: 'Drop both ya\'s in wasl', secondary: '[Affirm BOTH ya\'s in wasl]' },
];

export function QaloonQuickRefDrawer() {
  const open = useCourseStore((s) => s.quickRefOpen);
  const setOpen = useCourseStore((s) => s.setQuickRefOpen);
  const [tab, setTab] = useState<'rumuz' | 'diacritics' | 'muqaddam'>('muqaddam');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-label="Qaloon Quick Reference"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="flex items-center justify-between border-b px-4 py-3.5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <h2 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
              Qaloon Quick Reference
            </h2>
            <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              Tariq al-Shatibiyyah — Primary vs. [Brackets]
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-1.5 hover:opacity-80 cursor-pointer"
            style={{ backgroundColor: 'var(--bg-well)', color: 'var(--ink-secondary)' }}
            aria-label="Close quick reference"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className="grid grid-cols-3 gap-1 border-b p-2"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-well)' }}
        >
          {[
            { id: 'muqaddam', label: 'Primary [2nd]', icon: Sparkles },
            { id: 'diacritics', label: 'Mushaf Marks', icon: BookMarked },
            { id: 'rumuz', label: 'Matn Rumuz', icon: Compass },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as 'rumuz' | 'diacritics' | 'muqaddam')}
                className="flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                  color: active ? 'var(--accent-emerald)' : 'var(--ink-secondary)',
                  boxShadow: active ? 'var(--shadow-card)' : 'none',
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {tab === 'muqaddam' &&
            MUQADDAM_CHEAT.map((row) => (
              <div
                key={row.rule}
                className="rounded-xl border p-3 text-xs"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="font-bold" style={{ color: 'var(--ink-primary)' }}>
                  {row.rule}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span
                    className="rounded-md px-2 py-0.5 font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-emerald-soft)',
                      color: 'var(--accent-emerald)',
                    }}
                  >
                    {row.primary}
                  </span>
                  <span
                    className="rounded-md px-2 py-0.5 font-medium"
                    style={{
                      backgroundColor: 'var(--bracket-bg)',
                      color: 'var(--bracket-ink)',
                    }}
                  >
                    {row.secondary}
                  </span>
                </div>
              </div>
            ))}

          {tab === 'diacritics' &&
            QALOON_DIACRITIC_LEGEND.map((d) => (
              <div
                key={d.nameEn}
                className="rounded-xl border p-3 text-xs"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {d.nameEn}
                  </span>
                  <span
                    dir="rtl"
                    className="rounded-lg px-2.5 py-0.5 font-arabic-uthmani text-lg"
                    style={{
                      backgroundColor: 'var(--accent-emerald-soft)',
                      color: 'var(--accent-emerald)',
                    }}
                  >
                    {d.exampleAr}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  {d.nameAr}
                </div>
                <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {d.meaning}
                </p>
              </div>
            ))}

          {tab === 'rumuz' &&
            QALOON_RUMUZ_CARDS.map((r) => (
              <div
                key={r.code}
                className="flex items-start gap-3 rounded-xl border p-3"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div
                  dir="rtl"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-arabic-uthmani text-xl font-bold"
                  style={{
                    backgroundColor: 'var(--accent-emerald-soft)',
                    color: 'var(--accent-emerald)',
                    border: '1px solid var(--accent-emerald-border)',
                  }}
                >
                  {r.code}
                </div>
                <div className="min-w-0 text-xs">
                  <div className="font-bold text-sm" style={{ color: 'var(--ink-primary)' }}>
                    {r.label}
                  </div>
                  <p className="mt-0.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {r.detail}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </aside>
    </div>
  );
}
