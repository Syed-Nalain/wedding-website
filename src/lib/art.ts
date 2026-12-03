/**
 * Small SVG path generators. Everything decorative on the page is made from these,
 * so colours and sizes can change without image files.
 */

export const r2 = (n: number) => Math.round(n * 100) / 100;

/** Seeded random numbers, so server and browser render identical star fields. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Star polygon with `points` tips. Alternates between outer and inner radius. */
export function starPath(cx: number, cy: number, outer: number, inner: number, points = 8, rotation = -Math.PI / 2) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rotation + (i * Math.PI) / points;
    pts.push(`${r2(cx + r * Math.cos(a))} ${r2(cy + r * Math.sin(a))}`);
  }
  return `M${pts.join('L')}Z`;
}

export interface ArchSpec {
  x0: number;
  x1: number;
  bottom: number;
  /** y where the straight sides end and the curve begins */
  spring: number;
  /** foils (scallops) per side */
  lobes: number;
  /** arc radius as a fraction of the chord. 0.5 is a semicircle, larger is shallower. */
  lobeRatio?: number;
}

/** A pointed Mughal arch whose edge is a row of cusped foils. */
export function archPath(spec: ArchSpec) {
  const { x0, x1, bottom, spring, lobes, lobeRatio = 0.6 } = spec;
  const R = x1 - x0;
  const apexAngle = Math.acos(-0.5);
  const left: [number, number][] = [];
  for (let i = 0; i <= lobes; i++) {
    const th = Math.PI - (i * (Math.PI - apexAngle)) / lobes;
    left.push([x1 + R * Math.cos(th), spring - R * Math.sin(th)]);
  }
  const right = left
    .slice(0, -1)
    .reverse()
    .map(([x, y]) => [x0 + x1 - x, y] as [number, number]);
  const seq = [...left, ...right];
  let d = `M${r2(x0)} ${r2(bottom)}L${r2(seq[0][0])} ${r2(seq[0][1])}`;
  for (let i = 1; i < seq.length; i++) {
    const [px, py] = seq[i - 1];
    const [x, y] = seq[i];
    const rr = r2(Math.hypot(x - px, y - py) * lobeRatio);
    d += `A${rr} ${rr} 0 0 1 ${r2(x)} ${r2(y)}`;
  }
  return d + `L${r2(x1)} ${r2(bottom)}Z`;
}

/** The window opening. Everything in the entrance is drawn in this 400 x 620 space. */
export const FRAME = { w: 400, h: 620 };
export const ARCH: ArchSpec = { x0: 20, x1: 380, bottom: 620, spring: 330, lobes: 5 };

export function archOffset(grow: number): ArchSpec {
  return { ...ARCH, x0: ARCH.x0 - grow, x1: ARCH.x1 + grow };
}

/** Onion dome, base centred at (cx, base). */
export function domePath(cx: number, base: number, w: number, h: number) {
  const hw = w / 2;
  return (
    `M${r2(cx - hw)} ${r2(base)}` +
    `C${r2(cx - hw - w * 0.12)} ${r2(base - h * 0.45)} ${r2(cx - w * 0.1)} ${r2(base - h * 0.62)} ${r2(cx)} ${r2(base - h)}` +
    `C${r2(cx + w * 0.1)} ${r2(base - h * 0.62)} ${r2(cx + hw + w * 0.12)} ${r2(base - h * 0.45)} ${r2(cx + hw)} ${r2(base)}Z`
  );
}

/** Thin finial rising from a dome tip. */
export function finialPath(cx: number, tip: number, h: number) {
  return `M${r2(cx - 1.2)} ${r2(tip + 1)}V${r2(tip - h)}H${r2(cx + 1.2)}V${r2(tip + 1)}Z`;
}

export function minaretPath(cx: number, base: number, w: number, h: number) {
  const hw = w / 2;
  const top = base - h;
  const gallery = top + h * 0.22;
  const capH = h * 0.2;
  return (
    `M${r2(cx - hw)} ${base}V${r2(gallery)}H${r2(cx - hw * 1.6)}V${r2(gallery - h * 0.035)}H${r2(cx + hw * 1.6)}V${r2(gallery)}H${r2(cx + hw)}V${base}Z` +
    domePath(cx, gallery - h * 0.035, w * 1.5, capH) +
    finialPath(cx, gallery - h * 0.035 - capH, h * 0.08)
  );
}

/** Open pavilion: four pillars, a slab and a small dome. */
export function chhatriPath(cx: number, base: number, w: number, h: number) {
  const pillarH = h * 0.42;
  const pw = Math.max(2.4, w * 0.07);
  const slabY = base - pillarH;
  let d = '';
  for (const t of [0, 0.34, 0.66, 1]) {
    const x = cx - w / 2 + t * (w - pw);
    d += `M${r2(x)} ${r2(base)}V${r2(slabY)}H${r2(x + pw)}V${r2(base)}Z`;
  }
  d += `M${r2(cx - w * 0.58)} ${r2(slabY)}V${r2(slabY - h * 0.06)}H${r2(cx + w * 0.58)}V${r2(slabY)}Z`;
  d += domePath(cx, slabY - h * 0.06, w * 0.95, h * 0.45);
  d += finialPath(cx, slabY - h * 0.06 - h * 0.45, h * 0.1);
  return d;
}

/** Battlemented wall. */
export function wallPath(x0: number, x1: number, base: number, top: number, merlon = 12, gap = 9, mh = 9) {
  let d = `M${x0} ${base}V${top}`;
  let x = x0;
  while (x < x1) {
    const e = Math.min(x + merlon, x1);
    d += `V${top - mh}H${e}V${top}`;
    x = e;
    if (x >= x1) break;
    const g = Math.min(x + gap, x1);
    d += `H${g}`;
    x = g;
  }
  return d + `V${base}Z`;
}

/** Pointed arch window, top-left at (x, y). */
export function windowPath(x: number, y: number, w = 12, h = 24) {
  const hw = w / 2;
  return (
    `M${r2(x)} ${r2(y + h)}V${r2(y + h * 0.4)}` +
    `Q${r2(x)} ${r2(y + h * 0.1)} ${r2(x + hw)} ${r2(y - h * 0.15)}` +
    `Q${r2(x + w)} ${r2(y + h * 0.1)} ${r2(x + w)} ${r2(y + h * 0.4)}V${r2(y + h)}Z`
  );
}

/** One flower petal pointing up from the origin. */
export function petalPath(len: number, wid: number) {
  return (
    `M0 0C${r2(-wid)} ${r2(-len * 0.3)} ${r2(-wid * 0.9)} ${r2(-len * 0.82)} 0 ${r2(-len)}` +
    `C${r2(wid * 0.9)} ${r2(-len * 0.82)} ${r2(wid)} ${r2(-len * 0.3)} 0 0Z`
  );
}
