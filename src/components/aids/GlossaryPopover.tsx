'use client';

import { useEffect, useRef, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { GLOSSARY_BY_ID } from '@/data/glossary';

export function GlossaryChips({ ids }: { ids?: string[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openId) return;
    function onDocClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenId(null);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpenId(null);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [openId]);

  const entries = (ids ?? []).map((id) => GLOSSARY_BY_ID[id]).filter(Boolean);
  if (entries.length === 0) return null;

  const active = openId ? GLOSSARY_BY_ID[openId] : null;

  return (
    <div ref={wrapRef} className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide mr-1"
          style={{ color: 'var(--ink-muted)' }}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Key Terms:
        </span>
        {entries.map((entry) => {
          const isOpen = openId === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setOpenId(isOpen ? null : entry.id)}
              className="rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: isOpen ? 'var(--accent-emerald)' : 'var(--bg-well)',
                color: isOpen ? '#ffffff' : 'var(--ink-secondary)',
                border: `1px solid ${isOpen ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`,
              }}
            >
              {entry.term}
            </button>
          );
        })}
      </div>

      {active && (
        <div
          className="mt-2.5 rounded-xl p-3.5 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--bg-well)',
            border: '1px solid var(--border-strong)',
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-sm" style={{ color: 'var(--ink-primary)' }}>
                  {active.term}
                </span>
                <span
                  dir="rtl"
                  className="font-arabic-uthmani text-base"
                  style={{ color: 'var(--accent-emerald)' }}
                >
                  {active.arabic}
                </span>
              </div>
              <p className="mt-1 font-medium" style={{ color: 'var(--ink-primary)' }}>
                {active.shortDef}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpenId(null)}
              className="rounded-md p-1 cursor-pointer"
              style={{ color: 'var(--ink-muted)' }}
              aria-label="Close glossary definition"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
            {active.plainEnglish}
          </p>
          {active.exampleAr && (
            <div
              className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg px-2.5 py-1.5"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <span dir="rtl" className="font-arabic-uthmani text-base" style={{ color: 'var(--accent-emerald)' }}>
                {active.exampleAr}
              </span>
              {active.exampleEn && (
                <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {active.exampleEn}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
