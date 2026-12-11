import assert from 'node:assert/strict';
import { canopyOutline, shadowOffset } from './app.mjs';
const northSun = shadowOffset(2, 45, 0);
assert.ok(Math.abs(northSun.distance - 2) < 1e-10);
assert.ok(Math.abs(northSun.north + 2) < 1e-10);
const eastSun = shadowOffset(2, 45, 90);
assert.ok(Math.abs(eastSun.east + 2) < 1e-10);
assert.ok(shadowOffset(2, 90, 0).distance < 1e-10);

assert.deepEqual(shadowOffset(2, 90, 80), { distance: 0, east: 0, north: 0 });
assert.deepEqual(shadowOffset(2, 45, Number.MAX_VALUE), shadowOffset(2, 45, Number.MAX_VALUE % 360));
assert.throws(() => shadowOffset(2, 0, 0), RangeError);
assert.ok(canopyOutline(6, 2, 90).every(([x, y]) => Math.abs(Math.abs(x) - 1) < 1e-12 && Math.abs(Math.abs(y) - 3) < 1e-12));
