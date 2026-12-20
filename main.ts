import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beginner inspired-by recipe built from the publicly listed notes only.
// This is an original kitchen blend, not the brand's formula.
const ingredients: ReadonlyArray<readonly [string, number]> = [
  ["vanilla", 0.5],
  ["black coffee", 0.4],
  ["jasmine", 0.3],
  ["orange blossom", 0.25],
  ["pear", 0.2],
  ["patchouli", 0.15],
  ["pink pepper", 0.1],
  ["cedarwood", 0.1],
];
const alcoholGrams = 8;

const blendGrams = ingredients.reduce((sum, [, grams]) => sum + grams, 0);
if (Math.abs(blendGrams - 2) > 1e-9) {
  throw new Error(`blend must total 2.00 g, got ${blendGrams.toFixed(2)} g`);
}
if (ingredients.some(([, grams]) => grams <= 0)) {
  throw new Error("every ingredient needs a positive gram amount");
}

const blendLine = ingredients
  .map(([name, grams]) => `${name} ${grams.toFixed(2)} g`)
  .join("; ");

const entry = `Kitchen Perfumery: Inspired-by Black Opium (not the original formula)
10 g beginner spray: ${blendGrams.toFixed(2)} g aroma blend + ${alcoholGrams.toFixed(2)} g perfumer's alcohol.
Blend: ${blendLine}.
Method: 1) Weigh in clean glass on a 0.01 g scale. 2) Add patchouli, cedarwood, vanilla; then jasmine, orange blossom, coffee; last pear, pink pepper. 3) Stir gently, add alcohol, funnel into an amber spray bottle. 4) Shake; macerate/cure 2-4 weeks cool/dark, shake daily in week 1, then rest 2 days. Test on paper first.
Safety: Use cosmetic-grade materials; check each supplier's IFRA/skin limit and lower any ingredient if needed. Patch-test inner elbow, wait 24 h; stop if irritation. Avoid eyes, broken skin, ingestion; flammable - keep from flame/children. Sweet coffee-vanilla opens bright, dries warm floral-woody.
`;

// Gate is 1-1000 characters including newlines; keep a safety margin.
if (entry.length < 1 || entry.length > 960) {
  throw new Error(`entry length ${entry.length} outside safe 1-960`);
}
for (const [name] of ingredients) {
  if (!entry.toLowerCase().includes(name)) {
    throw new Error(`entry is missing note: ${name}`);
  }
}
for (const required of ["macerate/cure", "Patch-test", "not the original"]) {
  if (!entry.includes(required)) throw new Error(`entry missing: ${required}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== entry) throw new Error("read-back mismatch");
console.log(`wrote ${outPath} (${back.length} chars)`);
