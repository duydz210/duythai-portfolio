import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRingGeometry,
  getActiveRingIndex,
  getTargetScrollTopForPanel,
} from '../src/utils/ringMath.ts';

describe('computeRingGeometry', () => {
  it('computes radius, stepDeg, and maxRotationDeg for 4 panels', () => {
    const geo = computeRingGeometry(4, 360, 0.2);
    // (360 / 2) / tan(PI / 4) = 180; * 1.2 = 216
    assert.ok(Math.abs(geo.radius - 216) < 0.01);
    assert.equal(geo.stepDeg, 90);
    assert.equal(geo.maxRotationDeg, -270);
  });

  it('handles degenerate panel counts (0 or 1) safely without NaN or Infinity', () => {
    const zero = computeRingGeometry(0, 360);
    assert.equal(zero.radius, 0);
    assert.equal(zero.stepDeg, 0);
    assert.equal(zero.maxRotationDeg, 0);

    const one = computeRingGeometry(1, 360);
    assert.equal(one.radius, 0);
    assert.equal(one.stepDeg, 0);
    assert.equal(one.maxRotationDeg, 0);
  });

  it('clamps non-positive panelWidth and negative gapRatio safely', () => {
    const geo = computeRingGeometry(4, -100, -0.5);
    assert.equal(geo.radius, 0);
    assert.equal(geo.stepDeg, 90);
  });
});

describe('getActiveRingIndex', () => {
  it('maps normalized scroll progress to nearest panel index and clamps bounds', () => {
    assert.equal(getActiveRingIndex(-0.3, 4), 0);
    assert.equal(getActiveRingIndex(0, 4), 0);
    assert.equal(getActiveRingIndex(0.34, 4), 1);
    assert.equal(getActiveRingIndex(0.67, 4), 2);
    assert.equal(getActiveRingIndex(1, 4), 3);
    assert.equal(getActiveRingIndex(1.8, 4), 3);
  });

  it('returns 0 when panelCount <= 1 or progress is NaN', () => {
    assert.equal(getActiveRingIndex(0.5, 1), 0);
    assert.equal(getActiveRingIndex(0.5, 0), 0);
    assert.equal(getActiveRingIndex(Number.NaN, 4), 0);
  });
});

describe('getTargetScrollTopForPanel', () => {
  it('computes exact scrollTop inside a sticky scroll rail', () => {
    // sectionTop = 1000, sectionHeight = 3400, viewportHeight = 900 -> travel = 2500
    assert.equal(getTargetScrollTopForPanel(1000, 3400, 900, 0, 4), 1000);
    assert.equal(getTargetScrollTopForPanel(1000, 3400, 900, 3, 4), 3500);
    const mid = getTargetScrollTopForPanel(1000, 3400, 900, 1, 4);
    assert.ok(Math.abs(mid - (1000 + 2500 / 3)) < 0.01);
  });

  it('clamps out-of-range indices and handles non-scrollable sections', () => {
    assert.equal(getTargetScrollTopForPanel(500, 600, 900, 2, 4), 500);
    assert.equal(getTargetScrollTopForPanel(500, 2000, 800, 9, 4), 1700);
    assert.equal(getTargetScrollTopForPanel(500, 2000, 800, -2, 4), 500);
  });
});
