import { expect, it } from 'vitest';
import { lerpMat } from './anim';
import { diag } from './math/mat2';

it.each([0, 0.25, 0.5, 0.75, 1])(
  'keeps opposite finite endpoints finite at progress %s', (t) => {
    const from = diag(1e308, -1e308);
    const to = diag(-1e308, 1e308);
    const frame = lerpMat(from, to, t);
    expect(Object.values(frame).every(Number.isFinite)).toBe(true);
    expect(frame.a / 1e308).toBeCloseTo(1 - 2 * t, 14);
    expect(frame.d / 1e308).toBeCloseTo(2 * t - 1, 14);
    expect(frame.b).toBe(0);
    expect(frame.c).toBe(0);
    if (t === 0) expect(frame).toEqual(from);
    if (t === 1) expect(frame).toEqual(to);
  },
);

it('preserves large same-sign entries while interpolating every entry', () => {
  const from = { a: 1e308, b: -1e308, c: 2, d: -4 };
  const to = { a: 1.5e308, b: -1.5e308, c: 6, d: 0 };
  const frame = lerpMat(from, to, 0.5);
  expect(frame).toEqual({ a: 1.25e308, b: -1.25e308, c: 4, d: -2 });
  expect(lerpMat(from, from, 0.5)).toEqual(from);
});
