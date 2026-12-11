import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { dataCenterDotRadius, orderForDrawing } from '../src/components/map/data-center-dot-style.ts';

describe('data center dot radius', () => {
  it('grows with IT power so large sites stand out', () => {
    const r = (mw: number | null) => dataCenterDotRadius(mw, 5);
    assert.ok(r(1) < r(20));
    assert.ok(r(20) < r(100));
    assert.ok(r(100) < r(500));
  });

  it('draws a site with unknown power at the base size, below any powered site', () => {
    assert.equal(dataCenterDotRadius(null, 5), dataCenterDotRadius(0, 5));
    assert.ok(dataCenterDotRadius(null, 5) <= dataCenterDotRadius(0.5, 5));
  });

  it('caps the largest sites so one dot cannot cover a metro', () => {
    assert.equal(dataCenterDotRadius(600, 5), dataCenterDotRadius(5000, 5));
    assert.ok(dataCenterDotRadius(5000, 5) <= dataCenterDotRadius(null, 5) * 5);
  });

  it('keeps the world view finer than the city view at every power', () => {
    for (const mw of [null, 1, 50, 600]) assert.ok(dataCenterDotRadius(mw, 1.6) < dataCenterDotRadius(mw, 9));
  });
});

describe('data center draw order', () => {
  it('draws large sites first so small ones stay visible on top', () => {
    const rows = [{ itPowerMW: 2 }, { itPowerMW: null }, { itPowerMW: 300 }, { itPowerMW: 40 }];
    assert.deepEqual(orderForDrawing(rows).map((r) => r.itPowerMW), [300, 40, 2, null]);
    assert.equal(rows[0]!.itPowerMW, 2, 'input left untouched');
  });
});
