'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, ShieldAlert, Sparkles, Table2, XCircle } from 'lucide-react';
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
  const [scenarioId, setScenarioId] = useState<string>(TAHRIR_SCENARIOS[0].id);
  const scenario = useMemo(
    () => TAHRIR_SCENARIOS.find((s) => s.id === scenarioId) ?? TAHRIR_SCENARIOS[0],
    [scenarioId]
  );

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
            bg: 'var(--accent-sky-soft)',
            border: 'var(--accent-sky-border)',
            ink: 'var(--accent-sky)',
            Icon: CheckCircle2,
          };

  const VerdictIcon = verdictStyles.Icon;

  return (
    <section className="academy-card rounded-2xl p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
            style={{
              backgroundColor: 'var(--accent-amber-soft)',
              color: 'var(--accent-amber)',
            }}
          >
            Interactive Tahrirat Engine
          </span>
          <h2 className="mt-1.5 text-lg sm:text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
            Shatibiyyah Combination Simulator
          </h2>
          <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Toggle Qaloon&apos;s variable rules inside real Quranic verses to test which combinations are{' '}
            <strong style={{ color: 'var(--accent-emerald)' }}>Valid</strong> vs.{' '}
            <strong style={{ color: 'var(--accent-rose)' }}>Forbidden</strong> in Tariq al-Shatibiyyah.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTruthTable((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer"
          style={{
            backgroundColor: showTruthTable ? 'var(--accent-emerald)' : 'var(--bg-well)',
            color: showTruthTable ? '#ffffff' : 'var(--ink-primary)',
            borderColor: showTruthTable ? 'var(--accent-emerald)' : 'var(--border-subtle)',
          }}
        >
          <Table2 className="h-3.5 w-3.5" />
          {showTruthTable ? 'Hide Full Truth Table' : `View All ${scenario.totalCount} Combos`}
        </button>
      </div>

      {/* Scenario Picker */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {TAHRIR_SCENARIOS.map((s) => {
          const active = s.id === scenario.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setScenarioId(s.id);
                setShowTruthTable(false);
              }}
              className="rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--accent-emerald)' : 'var(--bg-well)',
                color: active ? '#ffffff' : 'var(--ink-secondary)',
                border: `1px solid ${active ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`,
              }}
            >
              {s.title} ({s.validCount}/{s.totalCount})
            </button>
          );
        })}
      </div>

      {/* Selected Ayah Banner */}
      <div
        className="mt-4 rounded-xl border p-4"
        style={{ backgroundColor: 'var(--bg-well)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold" style={{ color: 'var(--accent-emerald)' }}>
            {scenario.ayahRef}
          </span>
          <span dir="rtl" className="font-arabic-classical text-sm font-semibold" style={{ color: 'var(--ink-secondary)' }}>
            {scenario.titleAr}
          </span>
        </div>
        <p
          dir="rtl"
          className="mt-2 text-right font-arabic-uthmani text-xl sm:text-2xl leading-loose"
          style={{ color: 'var(--ink-primary)' }}
        >
          {scenario.ayahAr}
        </p>
        <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {scenario.summaryEn}
        </p>
      </div>

      {/* Dimension Toggles */}
      <div
        className={cn(
          'mt-4 grid gap-3',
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
            <div
              key={dim.id}
              className="rounded-xl border p-3"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                {dim.label}
              </div>
              <div dir="rtl" className="text-[11px] font-arabic-classical" style={{ color: 'var(--ink-muted)' }}>
                {dim.labelAr}
              </div>
              <div className="mt-2.5 flex flex-col gap-1.5">
                {dim.options.map((opt) => {
                  const chosen = current === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectOption(dim.id, opt.id)}
                      className="flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-all cursor-pointer"
                      style={{
                        backgroundColor: chosen ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
                        borderColor: chosen ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                        color: chosen ? 'var(--accent-emerald)' : 'var(--ink-secondary)',
                      }}
                    >
                      <span>{opt.label}</span>
                      <span dir="rtl" className="font-arabic-classical text-xs opacity-80">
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

      {/* Live Verdict Banner */}
      <div
        role="status"
        className="mt-4 rounded-xl border p-4"
        style={{
          backgroundColor: verdictStyles.bg,
          borderColor: verdictStyles.border,
        }}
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
            <p className="mt-1 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
              {evaluation.reasonEn}
            </p>
            {evaluation.reasonAr && (
              <p
                dir="rtl"
                className="mt-1.5 text-right font-arabic-classical text-sm font-semibold"
                style={{ color: verdictStyles.ink }}
              >
                {evaluation.reasonAr}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Complete Truth Table */}
      {showTruthTable && (
        <div
          className="mt-4 overflow-x-auto rounded-xl border"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <table className="w-full text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-well)', color: 'var(--ink-secondary)' }}>
                <th className="px-3 py-2 font-semibold">#</th>
                {scenario.dimensions.map((d) => (
                  <th key={d.id} className="px-3 py-2 font-semibold">
                    {d.label}
                  </th>
                ))}
                <th className="px-3 py-2 font-semibold">Shatibiyyah Ruling</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {allCombos.map((combo, idx) => {
                const res = scenario.evaluate(combo);
                const isForb = res.status === 'forbidden';
                return (
                  <tr
                    key={idx}
                    onClick={() =>
                      setSelections((prev) => ({ ...prev, [scenario.id]: { ...combo } }))
                    }
                    className="cursor-pointer transition-colors hover:opacity-90"
                    style={{
                      backgroundColor: isForb ? 'var(--accent-rose-soft)' : 'var(--bg-surface)',
                    }}
                  >
                    <td className="px-3 py-2 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {idx + 1}
                    </td>
                    {scenario.dimensions.map((d) => {
                      const opt = d.options.find((o) => o.id === combo[d.id]);
                      return (
                        <td key={d.id} className="px-3 py-2 font-medium" style={{ color: 'var(--ink-primary)' }}>
                          {opt?.label}
                        </td>
                      );
                    })}
                    <td className="px-3 py-2 font-bold">
                      {isForb ? (
                        <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent-rose)' }}>
                          <ShieldAlert className="h-3.5 w-3.5" /> Forbidden
                        </span>
                      ) : res.status === 'muqaddam' ? (
                        <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent-emerald)' }}>
                          <Sparkles className="h-3.5 w-3.5" /> Valid (Primary)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent-sky)' }}>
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
