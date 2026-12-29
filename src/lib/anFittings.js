// AN (Army-Navy) flare fitting reference data.
// Dash number = tube outside diameter in sixteenths of an inch.
// mm = dash x 1.5875 exactly (25.4 / 16). Thread sizes follow the standard
// AN/JIC 37-degree flare series (SAE J514 thread sizes).
export const AN_SIZES = [
  { dash: 2, tubeIn: '1/8', thread: '5/16-24', threadIn: 5 / 16, tpi: 24, nominalHoseIdIn: 1 / 8, approxHoseIdIn: 1 / 16 },
  { dash: 3, tubeIn: '3/16', thread: '3/8-24', threadIn: 3 / 8, tpi: 24, nominalHoseIdIn: 3 / 16, approxHoseIdIn: 1 / 8 },
  { dash: 4, tubeIn: '1/4', thread: '7/16-20', threadIn: 7 / 16, tpi: 20, nominalHoseIdIn: 1 / 4, approxHoseIdIn: 3 / 16 },
  { dash: 5, tubeIn: '5/16', thread: '1/2-20', threadIn: 1 / 2, tpi: 20, nominalHoseIdIn: 5 / 16, approxHoseIdIn: 1 / 4 },
  { dash: 6, tubeIn: '3/8', thread: '9/16-18', threadIn: 9 / 16, tpi: 18, nominalHoseIdIn: 3 / 8, approxHoseIdIn: 5 / 16 },
  { dash: 8, tubeIn: '1/2', thread: '3/4-16', threadIn: 3 / 4, tpi: 16, nominalHoseIdIn: 1 / 2, approxHoseIdIn: 7 / 16 },
  { dash: 10, tubeIn: '5/8', thread: '7/8-14', threadIn: 7 / 8, tpi: 14, nominalHoseIdIn: 5 / 8, approxHoseIdIn: 1 / 2 },
  { dash: 12, tubeIn: '3/4', thread: '1-1/16-12', threadIn: 17 / 16, tpi: 12, nominalHoseIdIn: 3 / 4, approxHoseIdIn: 5 / 8 },
  { dash: 16, tubeIn: '1', thread: '1-5/16-12', threadIn: 21 / 16, tpi: 12, nominalHoseIdIn: 1, approxHoseIdIn: 7 / 8 },
  { dash: 20, tubeIn: '1-1/4', thread: '1-5/8-12', threadIn: 13 / 8, tpi: 12, nominalHoseIdIn: 1.25, approxHoseIdIn: 1.125 },
];

export const dashToMm = (dash) => dash * 1.5875;
export const mmToDash = (mm) => mm / 1.5875;
export const inToMm = (inches) => inches * 25.4;

export function nearestAnSize(dashValue) {
  if (!Number.isFinite(dashValue) || dashValue <= 0) return null;
  return AN_SIZES.reduce((best, row) =>
    Math.abs(row.dash - dashValue) < Math.abs(best.dash - dashValue) ? row : best
  );
}

// Identify an AN fitting from a measured male-thread outside diameter (mm)
// and optional threads-per-inch. Real threads measure slightly under nominal.
export function identifyAnByThread(threadOdMm, tpi) {
  if (!Number.isFinite(threadOdMm) || threadOdMm <= 0 || threadOdMm > 60) {
    return { error: 'Enter a thread outside diameter between 1 and 60 mm.' };
  }
  const scored = AN_SIZES.map((row) => {
    const nominalMm = inToMm(row.threadIn);
    const diff = Math.abs(nominalMm - threadOdMm);
    const tpiDiff = Number.isFinite(tpi) && tpi > 0 ? Math.abs(row.tpi - tpi) : 0;
    return { row, nominalMm, diff, tpiDiff, score: diff + tpiDiff * 0.35 };
  }).sort((a, b) => a.score - b.score);
  const best = scored[0];
  const confidence = best.diff <= 0.6 && best.tpiDiff === 0 ? 'High'
    : best.diff <= 1.0 ? 'Medium' : 'Low — check flare angle and thread pitch';
  return { ...best, confidence, alternatives: scored.slice(1, 3) };
}

// Fuel line sizing estimate. BSFC = brake specific fuel consumption
// (lb of fuel per horsepower per hour). Flow includes a safety margin.
// This is a planning estimate only — always confirm against the pump,
// regulator and hose manufacturer specifications for the actual system.
export function fuelLineSize({ horsepower, fuel = 'petrol', boosted = false, safetyMargin = 0.25 }) {
  const hp = Number(horsepower);
  if (!Number.isFinite(hp) || hp <= 0 || hp > 5000) {
    return { error: 'Enter horsepower between 1 and 5,000.' };
  }
  const bsfcBase = boosted ? 0.62 : 0.5;
  // E85 needs roughly 35% more volume than petrol for the same power.
  const volumeFactor = fuel === 'e85' ? 1.35 : fuel === 'diesel' ? 0.85 : 1;
  const bsfc = bsfcBase * volumeFactor;
  const lbPerGallon = fuel === 'diesel' ? 7.1 : 6.1;
  const gphRaw = (hp * bsfc) / lbPerGallon;
  const gph = gphRaw * (1 + safetyMargin);
  const lph = gph * 3.78541;
  const feed = gph <= 45 ? 6 : gph <= 70 ? 8 : gph <= 110 ? 10 : gph <= 160 ? 12 : 16;
  const returnSize = feed <= 6 ? 6 : feed === 8 ? 6 : feed === 10 ? 8 : feed === 12 ? 10 : 12;
  return { hp, fuel, boosted, bsfc, gphRaw, gph, lph, feed, returnSize };
}

// Common thread designations for the identifier tool.
export const COMMON_THREADS = [
  ...AN_SIZES.map((r) => ({ name: `-${r.dash} AN/JIC 37°`, designation: `${r.thread} UNF`, odMm: inToMm(r.threadIn), tpi: r.tpi })),
  { name: '1/4 UNC', designation: '1/4-20 UNC', odMm: 6.35, tpi: 20 },
  { name: '5/16 UNC', designation: '5/16-18 UNC', odMm: 7.94, tpi: 18 },
  { name: '3/8 UNC', designation: '3/8-16 UNC', odMm: 9.53, tpi: 16 },
  { name: '1/2 UNC', designation: '1/2-13 UNC', odMm: 12.7, tpi: 13 },
  { name: 'M6 coarse', designation: 'M6 × 1.0', odMm: 6, pitchMm: 1.0 },
  { name: 'M8 coarse', designation: 'M8 × 1.25', odMm: 8, pitchMm: 1.25 },
  { name: 'M10 coarse', designation: 'M10 × 1.5', odMm: 10, pitchMm: 1.5 },
  { name: 'M12 coarse', designation: 'M12 × 1.75', odMm: 12, pitchMm: 1.75 },
  { name: 'M14 coarse', designation: 'M14 × 2.0', odMm: 14, pitchMm: 2.0 },
  { name: 'M16 coarse', designation: 'M16 × 2.0', odMm: 16, pitchMm: 2.0 },
  { name: 'M18 coarse', designation: 'M18 × 2.5', odMm: 18, pitchMm: 2.5 },
  { name: 'M20 coarse', designation: 'M20 × 2.5', odMm: 20, pitchMm: 2.5 },
];

export function identifyThread(odMm, pitchMm, tpi) {
  if (!Number.isFinite(odMm) || odMm <= 0 || odMm > 60) {
    return { error: 'Enter a measured outside diameter between 1 and 60 mm.' };
  }
  const pitch = Number.isFinite(pitchMm) && pitchMm > 0 ? pitchMm
    : Number.isFinite(tpi) && tpi > 0 ? 25.4 / tpi : null;
  const scored = COMMON_THREADS.map((t) => {
    const tPitch = t.pitchMm || 25.4 / t.tpi;
    const odDiff = Math.abs(t.odMm - odMm);
    const pitchDiff = pitch ? Math.abs(tPitch - pitch) : 0;
    return { ...t, pitchMm: tPitch, odDiff, pitchDiff, score: odDiff + pitchDiff * 2 };
  }).sort((a, b) => a.score - b.score);
  return { matches: scored.slice(0, 4) };
}
