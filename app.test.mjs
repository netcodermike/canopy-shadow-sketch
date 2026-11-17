import assert from 'node:assert/strict';
import { shadowOffset } from './app.mjs';
const northSun = shadowOffset(2, 45, 0);
assert.ok(Math.abs(northSun.distance - 2) < 1e-10);
assert.ok(Math.abs(northSun.north + 2) < 1e-10);
const eastSun = shadowOffset(2, 45, 90);
assert.ok(Math.abs(eastSun.east + 2) < 1e-10);
assert.ok(shadowOffset(2, 90, 0).distance < 1e-10);
