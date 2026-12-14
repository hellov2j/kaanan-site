import { describe, it, expect } from 'vitest';
import { progressToFrame, coverUV, nearestLoaded } from './frames.js';

describe('progressToFrame', () => {
  it('clamps below 0 to first frame', () => expect(progressToFrame(-0.3, 80)).toBe(0));
  it('clamps above 1 to last frame', () => expect(progressToFrame(1.4, 80)).toBe(79));
  it('maps midpoint', () => expect(progressToFrame(0.5, 80)).toBe(40));
  it('maps end exactly', () => expect(progressToFrame(1, 80)).toBe(79));
  it('treats NaN as 0', () => expect(progressToFrame(NaN, 80)).toBe(0));
});

describe('coverUV', () => {
  it('is identity for matching aspect', () => {
    expect(coverUV(1920, 1080, 1920, 1080)).toEqual({ sx: 1, sy: 1, ox: 0, oy: 0 });
  });
  it('crops width on a portrait phone and centres', () => {
    const r = coverUV(390, 844, 1920, 1080);
    expect(r.sy).toBe(1);
    expect(r.sx).toBeLessThan(1);
    expect(r.ox).toBeCloseTo((1 - r.sx) / 2);
    expect(r.oy).toBe(0);
  });
  it('crops height on an ultrawide screen', () => {
    const r = coverUV(3440, 1000, 1920, 1080);
    expect(r.sx).toBe(1);
    expect(r.sy).toBeLessThan(1);
    expect(r.oy).toBeCloseTo((1 - r.sy) / 2);
  });
});

describe('nearestLoaded', () => {
  it('returns index when loaded', () => expect(nearestLoaded(3, [1, 1, 1, 1].map(Boolean))).toBe(3));
  it('finds the closest loaded neighbour', () => {
    expect(nearestLoaded(5, [true, false, false, false, false, false, false, true])).toBe(7);
    expect(nearestLoaded(2, [true, false, false, false, false, false])).toBe(0);
  });
  it('returns -1 when nothing loaded', () => expect(nearestLoaded(2, [false, false, false])).toBe(-1));
});
