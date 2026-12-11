/**
 * Dot sizing for the Data Centers layer. About 6,500 of the ~11,600 sites carry a 451 Research IT power
 * figure (0.1 to ~600 MW; median ~2 MW, 99th percentile ~94 MW). Radius grows with the square root of
 * power, so dot area tracks megawatts, and is capped so the largest campus cannot cover a metro. Sites
 * without a figure draw at the base size.
 */

const MAX_SCALE = 4;
/** Power at which a dot reaches twice the base radius. */
const DOUBLE_AT_MW = 25;

function baseRadiusPx(zoom: number): number {
  return zoom < 3 ? 1.1 : zoom < 5 ? 1.6 : zoom < 7 ? 2.6 : 4.5;
}

export function dataCenterDotRadius(itPowerMW: number | null, zoom: number): number {
  const mw = itPowerMW != null && itPowerMW > 0 ? itPowerMW : 0;
  const scale = Math.min(MAX_SCALE, 1 + Math.sqrt(mw / DOUBLE_AT_MW));
  return baseRadiusPx(zoom) * scale;
}

/** Largest first, so smaller dots draw on top and stay clickable. Returns a new array. */
export function orderForDrawing<T extends { itPowerMW: number | null }>(rows: readonly T[]): T[] {
  return [...rows].sort((a, b) => (b.itPowerMW ?? -1) - (a.itPowerMW ?? -1));
}
