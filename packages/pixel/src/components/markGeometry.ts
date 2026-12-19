/*
 * Ti mark geometry: the four shapes of the "TiBox" board on its 12 x 16 grid. Black shapes are
 * painted first, blue on top. The i dot leaves out the corner the T bar used to cover, and the T
 * bar reaches 0.3 under the dot, so the closed mark draws the Penpot board exactly, with no seam
 * along the slanted edge. Open, each shape becomes half of one arm of a cross: the T the black
 * arm, the i the blue arm.
 */

type Point = readonly [number, number];
type Quad = readonly [Point, Point, Point, Point];

export type MarkEasing = 'smooth' | 'spring' | 'stepped' | 'linear';

export const MARK_SHAPES: ReadonlyArray<{ accent: boolean; pts: Quad }> = [
  {
    accent: false,
    pts: [
      [0, 0],
      [10.3, 0],
      [9.05, 3],
      [0, 3],
    ],
  }, // T bar
  {
    accent: false,
    pts: [
      [3, 3],
      [6, 3],
      [6, 16],
      [3, 16],
    ],
  }, // T stem
  {
    accent: true,
    pts: [
      [10, 0],
      [12, 0],
      [12, 3],
      [8.75, 3],
    ],
  }, // i dot
  {
    accent: true,
    pts: [
      [9, 6],
      [12, 6],
      [12, 16],
      [9, 16],
    ],
  }, // i stem
];

const R = Math.SQRT1_2;
/** Direction of the half-arm each shape becomes, on the diagonal cross. Stems keep their side; the top pieces swap. */
const CROSS_DIRS: readonly Point[] = [
  [R, -R],
  [-R, R],
  [-R, -R],
  [R, R],
];

/** Opening order: T bar, i dot, then the stems. Closing reverses it. */
export const MORPH_ORDER: readonly number[] = [0, 2, 1, 3];

const smooth = (u: number): number => (u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2);
export const MORPH_EASE: Record<MarkEasing, (u: number) => number> = {
  linear: (u) => u,
  smooth,
  spring: (u) => (u >= 1 ? 1 : 1 - Math.exp(-5 * u) * Math.cos(9 * u)),
  stepped: (u) => (u >= 1 ? 1 : Math.floor(smooth(u) * 6) / 6),
};

function quadArea(q: readonly Point[]): number {
  let s = 0;
  for (let i = 0; i < q.length; i++) {
    const a = q[i] as Point;
    const b = q[(i + 1) % q.length] as Point;
    s += a[0] * b[1] - b[0] * a[1];
  }
  return s;
}

/** Half of one arm: 3 units thick (the mark's stroke), 6 long, from the centre outwards. */
function halfArm(dir: Point): Point[] {
  const n: Point = [-dir[1], dir[0]];
  const s: Point = [6 - dir[0] * 0.04, 8 - dir[1] * 0.04]; // slight overlap hides the seam
  const e: Point = [6 + dir[0] * 6, 8 + dir[1] * 6];
  const q: Point[] = [
    [s[0] + n[0] * 1.5, s[1] + n[1] * 1.5],
    [e[0] + n[0] * 1.5, e[1] + n[1] * 1.5],
    [e[0] - n[0] * 1.5, e[1] - n[1] * 1.5],
    [s[0] - n[0] * 1.5, s[1] - n[1] * 1.5],
  ];
  if (quadArea(q) < 0) q.reverse();
  return q;
}

/** Rotates the target's corners so each one travels the shortest way and nothing twists. */
function alignCorners(src: Quad, q: Point[]): Point[] {
  let best = 0;
  let bestD = Number.POSITIVE_INFINITY;
  for (let k = 0; k < 4; k++) {
    let d = 0;
    for (let i = 0; i < 4; i++) {
      const t = q[(i + k) % 4] as Point;
      const a = src[i] as Point;
      d += (a[0] - t[0]) ** 2 + (a[1] - t[1]) ** 2;
    }
    if (d < bestD) {
      bestD = d;
      best = k;
    }
  }
  return src.map((_, i) => q[(i + best) % 4] as Point);
}

const CROSS_TARGETS: Point[][] = MARK_SHAPES.map((s, i) =>
  alignCorners(s.pts, halfArm(CROSS_DIRS[i] as Point)),
);

/** SVG points of shape `i`, `p` of the way (0 to 1) from the mark to the cross. */
export function markPoints(i: number, p: number): string {
  const to = CROSS_TARGETS[i] as Point[];
  const from = (MARK_SHAPES[i] as { pts: Quad }).pts;
  return from
    .map((a, k) => {
      const b = to[k] as Point;
      return `${(a[0] + (b[0] - a[0]) * p).toFixed(3)},${(a[1] + (b[1] - a[1]) * p).toFixed(3)}`;
    })
    .join(' ');
}
