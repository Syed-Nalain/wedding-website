/** Turns an SVG string into a CSS `url("data:...")` value. Colours must be literal (no CSS variables inside). */
export function svgUrl(svg: string): string {
  const s = svg.replace(/\s+/g, ' ').trim();
  return `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
}

/** Wraps tile contents in an <svg> of the given size. */
export function tile(w: number, h: number, inner: string): string {
  return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`);
}

/** Points of a regular star polygon, as an SVG points string. */
export function star(cx: number, cy: number, outer: number, inner: number, points: number, rot = -90): string {
  const out: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((rot + (i * 180) / points) * Math.PI) / 180;
    out.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return out.join(' ');
}
