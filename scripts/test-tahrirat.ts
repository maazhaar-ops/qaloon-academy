import assert from 'node:assert/strict';
import { TAHRIR_SCENARIOS, type TahrirScenario } from '../src/data/tahrirat';

function enumerateCombos(scenario: TahrirScenario): Array<Record<string, string>> {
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

console.log('Testing Qaloon Shatibiyyah Tahrirat Simulator rules...');

assert.equal(TAHRIR_SCENARIOS.length, 6, 'Expected 6 Tahrirat scenarios');

for (const scenario of TAHRIR_SCENARIOS) {
  const combos = enumerateCombos(scenario);
  assert.equal(
    combos.length,
    scenario.totalCount,
    `${scenario.id}: expected ${scenario.totalCount} total combos, got ${combos.length}`
  );
  const validCombos = combos.filter((c) => scenario.evaluate(c).status !== 'forbidden');
  assert.equal(
    validCombos.length,
    scenario.validCount,
    `${scenario.id}: expected ${scenario.validCount} valid combos, got ${validCombos.length}`
  );
  const defaultEval = scenario.evaluate(scenario.defaultSelection);
  assert.notEqual(
    defaultEval.status,
    'forbidden',
    `${scenario.id}: default selection must never be forbidden`
  );
  console.log(
    `  ✓ ${scenario.id}: ${validCombos.length} valid / ${combos.length - validCombos.length} forbidden (total ${combos.length})`
  );
}

// Explicit regression checks on the 3 forbidden Shatibiyyah faces of التَّوْرَاةَ
const tawrah = TAHRIR_SCENARIOS.find((s) => s.id === 'tawrah-full')!;
assert.equal(tawrah.evaluate({ tawrah: 'fath', munfasil: 'qasr', mim: 'sukun' }).status, 'forbidden');
assert.equal(tawrah.evaluate({ tawrah: 'fath', munfasil: 'tawassut', mim: 'silah' }).status, 'forbidden');
assert.equal(tawrah.evaluate({ tawrah: 'taqlil', munfasil: 'qasr', mim: 'silah' }).status, 'forbidden');
assert.equal(tawrah.evaluate({ tawrah: 'fath', munfasil: 'qasr', mim: 'silah' }).status, 'muqaddam');
assert.equal(tawrah.evaluate({ tawrah: 'taqlil', munfasil: 'tawassut', mim: 'silah' }).status, 'valid');

console.log('PASS: All 6 Tahrirat scenarios verified with exact Shatibiyyah valid/forbidden counts.');
