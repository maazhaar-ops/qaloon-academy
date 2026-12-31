'use client';

import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Sparkles,
  Table2,
  XCircle,
} from 'lucide-react';
import { TAHRIR_SCENARIOS, type TahrirScenario } from '@/data/tahrirat';
import { FootnoteBadge } from '@/components/scholarly/ScholarlyAnnotation';
import { cn } from '@/lib/cn';

function buildAllCombos(scenario: TahrirScenario): Array<Record<string, string>> {
  let combos: Array<Record<string, string>> = [{}];
  for (const dim of scenario.dimensions) {
    const next: Array<Record<string, string>> = [];
    for (const base of combos) {
      for (const opt of dim.options) {
        next.push({ ...base, [dim.id]: opt.id });
      }
    }
    combos = next;
  }
  return combos;
}

export function TahriratSimulator() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const scenario = TAHRIR_SCENARIOS[scenarioIdx] ?? TAHRIR_SCENARIOS[0];

  const [selections, setSelections] = useState<Record<string, Record<string, string>>>(() =>
    Object.fromEntries(TAHRIR_SCENARIOS.map((s) => [s.id, { ...s.defaultSelection }]))
  );
  const [showTruthTable, setShowTruthTable] = useState(false);

  const activeSel = selections[scenario.id] ?? scenario.defaultSelection;
  const evaluation = scenario.evaluate(activeSel);
  const allCombos = useMemo(() => buildAllCombos(scenario), [scenario]);

  function selectOption(dimId: string, optId: string) {
    setSelections((prev) => ({
      ...prev,
      [scenario.id]: {
        ...(prev[scenario.id] ?? scenario.defaultSelection),
        [dimId]: optId,
      },
    }));
  }

  function switchScenario(nextIdx: number) {
    setScenarioIdx((nextIdx + TAHRIR_SCENARIOS.length) % TAHRIR_SCENARIOS.length);
    setShowTruthTable(false);
  }

  const verdictStyles =
    evaluation.status === 'forbidden'
      ? {
          bg: 'var(--accent-rose-soft)',
          border: 'var(--accent-rose-border)',
          ink: 'var(--accent-rose)',
          Icon: XCircle,
        }
      : evaluation.status === 'muqaddam'
        ? {
            bg: 'var(--accent-emerald-soft)',
            border: 'var(--accent-emerald-border)',
            ink: 'var(--accent-emerald)',
            Icon: Sparkles,
          }
        : {
            bg: 'var(--bg-well)',
            border: 'var(--accent-emerald-border)',
            ink: 'var(--accent-emerald)',
            Icon: CheckCircle2,
          };

  const VerdictIcon = verdictStyles.Icon;

  return (
    <section className="academy-card rounded-2xl p-5 sm:p-6 space-y-5">
      {/* Clean Top Controls: Title + Single-Row Scenario Selector */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
            Interactive Tahrirat Simulator · {scenarioIdx + 1} of {TAHRIR_SCENARIOS.length}
          </p>
          <h2 className="mt-0.5 text-lg font-extrabold text-[var(--ink-primary)]">
            Shatibiyyah Combination Validator
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowTruthTable((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer self-start sm:self-auto ${
            showTruthTable
              ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald)] text-white'
              : 'border-[var(--border-subtle)] bg-[var(--bg-well)] text-[var(--ink-primary)]'
          }`}
        >
          <Table2 className="h-3.5 w-3.5" />
          <span>{showTruthTable ? 'Hide Truth Table' : `All ${scenario.totalCount} Combos`}</span>
        </button>
      </div>

      {/* Compact Scenario Picker Bar (No Wrapping Pill Wall!) */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => switchScenario(scenarioIdx - 1)}
          aria-label="Previous Tahrirat scenario"
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-2 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer shrink-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <select
          value={scenarioIdx}
          onChange={(e) => switchScenario(Number(e.target.value))}
          aria-label="Select Tahrirat scenario"
          className="flex-1 min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-2 text-xs sm:text-sm font-bold text-[var(--ink-primary)] outline-none"
        >
          {TAHRIR_SCENARIOS.map((s, i) => (
            <option key={s.id} value={i}>
              {i + 1}. {s.title} — {s.validCount}/{s.totalCount} valid
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => switchScenario(scenarioIdx + 1)}
          aria-label="Next Tahrirat scenario"
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-2 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer shrink-0"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Clean Verse Context */}
      <div className="rounded-xl bg-[var(--bg-well)]/75 p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[var(--accent-emerald)]">{scenario.ayahRef}</span>
          <span dir="rtl" className="font-arabic-classical text-xs text-[var(--ink-muted)]">
            {scenario.titleAr}
          </span>
        </div>
        <p
          dir="rtl"
          className="text-right font-arabic-uthmani text-xl sm:text-2xl text-[var(--ink-primary)]"
        >
          {scenario.ayahAr}
        </p>
        <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">{scenario.summaryEn}</p>
      </div>

      {/* Rule Dimension Columns */}
      <div
        className={cn(
          'grid gap-3',
          scenario.dimensions.length === 2
            ? 'grid-cols-1 sm:grid-cols-2'
            : scenario.dimensions.length === 3
              ? 'grid-cols-1 md:grid-cols-3'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        )}
      >
        {scenario.dimensions.map((dim) => {
          const current = activeSel[dim.id];
          return (
            <div key={dim.id} className="space-y-2">
              <div className="flex items-baseline justify-between gap-2 px-0.5">
                <span className="text-xs font-bold text-[var(--ink-primary)]">{dim.label}</span>
                <span dir="rtl" className="font-arabic-classical text-[11px] text-[var(--ink-muted)]">
                  {dim.labelAr}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                {dim.options.map((opt) => {
                  const chosen = current === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectOption(dim.id, opt.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer ${
                        chosen
                          ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-well)]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span dir="rtl" className="font-arabic-classical text-xs opacity-75">
                        {opt.labelAr}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Verdict */}
      <div
        role="status"
        className="rounded-xl border p-4"
        style={{ backgroundColor: verdictStyles.bg, borderColor: verdictStyles.border }}
      >
        <div className="flex items-start gap-3">
          <VerdictIcon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: verdictStyles.ink }} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-sm font-bold" style={{ color: verdictStyles.ink }}>
                {evaluation.headline}
              </span>
              {evaluation.footnoteId && <FootnoteBadge footnoteId={evaluation.footnoteId} indexNumber={1} />}
            </div>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--ink-primary)]">
              {evaluation.reasonEn}
            </p>
            {evaluation.reasonAr && (
              <p
                dir="rtl"
                className="mt-1 text-right font-arabic-classical text-xs font-semibold"
                style={{ color: verdictStyles.ink }}
              >
                {evaluation.reasonAr}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Optional Truth Table */}
      {showTruthTable && (
        <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[var(--bg-well)] text-[var(--ink-muted)]">
                <th className="px-3 py-2 font-bold">#</th>
                {scenario.dimensions.map((d) => (
                  <th key={d.id} className="px-3 py-2 font-bold">
                    {d.label}
                  </th>
                ))}
                <th className="px-3 py-2 font-bold">Ruling</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {allCombos.map((combo, idx) => {
                const res = scenario.evaluate(combo);
                const isForb = res.status === 'forbidden';
                return (
                  <tr
                    key={idx}
                    onClick={() =>
                      setSelections((prev) => ({ ...prev, [scenario.id]: { ...combo } }))
                    }
                    className="cursor-pointer transition hover:opacity-90"
                    style={{
                      backgroundColor: isForb ? 'var(--accent-rose-soft)' : 'var(--bg-surface)',
                    }}
                  >
                    <td className="px-3 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
                      {idx + 1}
                    </td>
                    {scenario.dimensions.map((d) => {
                      const opt = d.options.find((o) => o.id === combo[d.id]);
                      return (
                        <td key={d.id} className="px-3 py-2 font-medium text-[var(--ink-primary)]">
                          {opt?.label}
                        </td>
                      );
                    })}
                    <td className="px-3 py-2 font-bold">
                      {isForb ? (
                        <span className="inline-flex items-center gap-1 text-[var(--accent-rose)]">
                          <ShieldAlert className="h-3.5 w-3.5" /> Forbidden
                        </span>
                      ) : res.status === 'muqaddam' ? (
                        <span className="inline-flex items-center gap-1 text-[var(--accent-emerald)]">
                          <Sparkles className="h-3.5 w-3.5" /> Valid (Primary)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[var(--accent-emerald)]">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Valid
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
