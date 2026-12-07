import { apply, inverse, type Mat2, type Vec2 } from './mat2';

export function solve(m: Mat2, b: Vec2): Vec2 | null {
  const inv = inverse(m);
  if (!inv) return null;
  let x = apply(inv, b);
  if (!x.every(Number.isFinite) && b.every(Number.isFinite)) {
    const scale = Math.max(Math.abs(b[0]), Math.abs(b[1]));
    if (scale > 0) {
      // Let large opposing terms cancel before restoring the RHS magnitude.
      const scaled = apply(inv, [b[0] / scale, b[1] / scale]);
      x = [Number.isFinite(x[0]) ? x[0] : scaled[0] * scale,
        Number.isFinite(x[1]) ? x[1] : scaled[1] * scale];
    }
  }
  return x.every(Number.isFinite) ? x : null;
}
