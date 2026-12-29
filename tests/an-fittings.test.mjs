import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AN_SIZES, dashToMm, mmToDash, nearestAnSize,
  identifyAnByThread, fuelLineSize, identifyThread,
} from '../src/lib/anFittings.js';

test('dash to mm exact: 6AN = 9.525mm, 8AN = 12.7mm', () => {
  assert.ok(Math.abs(dashToMm(6) - 9.525) < 1e-9);
  assert.ok(Math.abs(dashToMm(8) - 12.7) < 1e-9);
  assert.ok(Math.abs(dashToMm(16) - 25.4) < 1e-9);
  assert.ok(Math.abs(mmToDash(9.525) - 6) < 1e-9);
});

test('standard threads: -6 is 9/16-18, -8 is 3/4-16, -10 is 7/8-14', () => {
  const byDash = Object.fromEntries(AN_SIZES.map((r) => [r.dash, r.thread]));
  assert.equal(byDash[6], '9/16-18');
  assert.equal(byDash[8], '3/4-16');
  assert.equal(byDash[10], '7/8-14');
  assert.equal(byDash[4], '7/16-20');
});

test('nearest size and invalid input', () => {
  assert.equal(nearestAnSize(6.4).dash, 6);
  assert.equal(nearestAnSize(9).dash, 8);
  assert.equal(nearestAnSize(0), null);
  assert.equal(nearestAnSize(NaN), null);
});

test('identify by thread OD: 14.1mm + 18 TPI = -6', () => {
  const r = identifyAnByThread(14.1, 18);
  assert.equal(r.row.dash, 6);
  assert.equal(r.confidence, 'High');
  assert.ok(identifyAnByThread(-5).error);
  assert.ok(identifyAnByThread(999).error);
});

test('fuel line: 400hp NA petrol flow and feed size with margin', () => {
  const r = fuelLineSize({ horsepower: 400, fuel: 'petrol', boosted: false });
  // 400*0.5/6.1=32.8 gph raw, +25% = 41 gph -> -6 threshold is 45, so -6
  assert.ok(Math.abs(r.gphRaw - 32.79) < 0.1);
  assert.equal(r.feed, 6);
  const big = fuelLineSize({ horsepower: 800, fuel: 'e85', boosted: true });
  assert.ok(big.feed >= 10);
  assert.ok(fuelLineSize({ horsepower: 0 }).error);
  assert.ok(fuelLineSize({ horsepower: 'abc' }).error);
  assert.ok(fuelLineSize({ horsepower: 99999 }).error);
});

test('thread identifier: 14.29mm 18TPI matches -6 AN first', () => {
  const r = identifyThread(14.29, null, 18);
  assert.match(r.matches[0].name, /-6 AN/);
  const m = identifyThread(10, 1.5, null);
  assert.match(m.matches[0].designation, /M10/);
  assert.ok(identifyThread(0).error);
});
