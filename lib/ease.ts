export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** 0 → 1 between a and b, eased at both ends. */
export function smooth(v: number, a: number, b: number): number {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
}

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
