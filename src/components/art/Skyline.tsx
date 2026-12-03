import { chhatriPath, domePath, finialPath, minaretPath, wallPath, windowPath } from '@/lib/art';

/**
 * Three-layer palace skyline at the bottom of the hero.
 * Far to near: faint, mid (central dome with lit windows), dark foreground wall.
 */
export function Skyline({ className }: { className?: string }) {
  const far =
    wallPath(0, 1200, 320, 268, 14, 10, 9) +
    minaretPath(150, 320, 14, 205) +
    minaretPath(1050, 320, 14, 205) +
    domePath(392, 268, 100, 72) +
    finialPath(392, 196, 18) +
    domePath(808, 268, 100, 72) +
    finialPath(808, 196, 18);

  const body = 'M470 320V238H730V320Z' + 'M548 238V224H652V238Z';
  const mid =
    wallPath(0, 470, 320, 292, 12, 9, 8) +
    wallPath(730, 1200, 320, 292, 12, 9, 8) +
    body +
    domePath(600, 224, 190, 118) +
    finialPath(600, 106, 26) +
    chhatriPath(486, 238, 38, 74) +
    chhatriPath(714, 238, 38, 74) +
    minaretPath(318, 320, 16, 238) +
    minaretPath(882, 320, 16, 238);

  const near =
    wallPath(0, 1200, 320, 300, 16, 12, 9) + chhatriPath(64, 300, 46, 92) + chhatriPath(1136, 300, 46, 92);

  const winX = [488, 516, 544];
  const lit: { d: string; delay: number }[] = [
    ...winX.map((x, i) => ({ d: windowPath(x, 262, 13, 26), delay: i * 1.3 })),
    ...winX.map((x, i) => ({ d: windowPath(1200 - x - 13, 262, 13, 26), delay: 0.7 + i * 1.1 })),
    { d: windowPath(588, 254, 24, 56), delay: 0.2 },
  ];

  return (
    <svg className={className} viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className="sk-far" d={far} />
      <path className="sk-mid" d={mid} />
      {lit.map((w, i) => (
        <path key={i} className="sk-win" d={w.d} style={{ animationDelay: `${w.delay}s` }} />
      ))}
      <path className="sk-near" d={near} />
    </svg>
  );
}
