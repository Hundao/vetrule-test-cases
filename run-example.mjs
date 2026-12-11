// An example: checks your own implementation of two calculators against these test cases.
// Run it with Node 18 or later, from this folder:  node run-example.mjs
// Replace the two functions with your own code, in any language; the comparison is the same:
// |your result - expected| <= tolerance for every expected number.
import { readFileSync } from 'node:fs';

const load = (name) => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));

// Energy requirement: RER = 70 x kg^0.75, DER = RER x factor (2021 AAHA Nutrition and Weight Management Guidelines).
const energy = ({ weightKg, factor }) => {
  const rerKcal = 70 * weightKg ** 0.75;
  return { rerKcal, derKcal: rerKcal * factor };
};

// Serum osmolality, formula A, with glucose and BUN in mg/dL: 2 x Na + glucose / 18 + BUN / 2.8.
const osmolality = ({ sodium, glucose, urea }) => ({ calculated: 2 * sodium + glucose / 18 + urea / 2.8 });

let passed = 0;
let failed = 0;
function compare(file, c, result) {
  for (const [field, want] of Object.entries(c.expected)) {
    if (typeof want !== 'number' || !(field in result)) continue;
    const tolerance = typeof c.tolerance === 'object' ? c.tolerance[field] : c.tolerance;
    const ok = Math.abs(result[field] - want) <= tolerance;
    ok ? passed++ : failed++;
    if (!ok) console.log(`FAIL ${file} ${c.id} ${field}: got ${result[field]}, expected ${want} ± ${tolerance}`);
  }
}

for (const c of load('./energy.json').cases) compare('energy', c, energy(c.input));
for (const c of load('./osmolality.json').cases) {
  const { formula, glucoseUnit, ureaUnit } = c.input;
  if (formula !== 'a' || glucoseUnit !== 'mgPerDl' || ureaUnit !== 'bunMgPerDl') continue; // other units: see the file
  compare('osmolality', c, osmolality(c.input));
}
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
