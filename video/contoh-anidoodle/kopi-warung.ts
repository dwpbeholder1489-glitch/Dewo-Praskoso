import { type P } from "./core";
import type { Film } from "./film";
import { Sheet, contour, dot, edgeDist, ellipseR, hatch, layLine, minus, poly, replay, smoothstep, union, type Cue } from "./colouredPencilKit";

// KOPI PAGI DI WARUNG · coloured pencil on cream paper (contoh anidoodle untuk TOKO SUBUR).
// IDEA: secangkir kopi hitam panas menunggu pembeli pertama. FOCAL: gelas kopi. LIGHT: satu
// cahaya pagi dari jendela kiri atas → bayangan jatuh ke KANAN-bawah, sisi kanan benda lebih gelap.
// SUBJECT (dari pengetahuan umum, tanpa merek): gelas belimbing (gelas kaca bersegi 8, mengecil ke
// bawah) di atas lepek, kopi tubruk hitam dengan ampas & sedikit busa; piring putih berisi tiga
// pisang goreng (kulit tepung kuning-cokelat, ujung lebih gosong); meja papan kayu.
// ORDER (medium): lay-in grafit → dinding → kayu → kopi → pisang → lapis kedua → gelap → garis → uap.

const D = 1080, ANG = -1.02, PAPER = "#f3ecdc";
const C = {
  lay: "#8a8378", wall: "#9fb3a6", wallWarm: "#d9b27a", wood: "#a8713f", woodDk: "#6e4424", grain: "#5a361c",
  coffee: "#3b2416", coffeeDk: "#1e120b", foam: "#a87a4e", glassC: "#8fa7a8", glassDk: "#4f6566",
  plate: "#c9cfd2", plateDk: "#8e989d", bun: "#d9a441", bunDk: "#a8612a", bunBurnt: "#6b3a18",
  sepia: "#3d2b20", steam: "#9b958c", shadow: "#5d4a3e",
};

// geometry (design units, 1080 square)
const tableY = 610;
const glass: P[] = [[352, 360], [508, 360], [492, 650], [368, 650]];
const coffeeTop = 405;
const coffee: P[] = [[354, coffeeTop], [506, coffeeTop], [492, 646], [368, 646]];
const saucerC: [number, number, number, number] = [430, 660, 150, 30];
const plateC: [number, number, number, number] = [745, 720, 215, 58];
const ring = (cx: number, cy: number, rx: number, ry: number, n = 48): P[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as P; });
// a pisang goreng: a long irregular lozenge, battered edge wobbling
const bun = (cx: number, cy: number, len: number, wid: number, rot: number, seed: number): P[] => {
  const pts: P[] = [], c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2, wob = 1 + 0.07 * Math.sin(a * 5 + seed) + 0.05 * Math.sin(a * 9 + seed * 2);
    const x = Math.cos(a) * len * wob, y = Math.sin(a) * wid * wob * (1 - 0.25 * Math.cos(a) ** 2);
    pts.push([cx + x * c - y * s, cy + x * s + y * c]);
  }
  return pts;
};
const buns = [bun(652, 702, 82, 27, -0.32, 1), bun(812, 698, 80, 26, 0.28, 2), bun(735, 752, 88, 28, 0.04, 3)];
const steam = (x0: number, k: number): P[] => Array.from({ length: 9 }, (_, i) => [x0 + Math.sin(i * 0.9 + k) * 14, 345 - i * 26] as P);

const draw = () => {
  const S = new Sheet();
  const glassR = poly(glass), saucer = ellipseR(...saucerC), plate = ellipseR(...plateC), bunR = buns.map(poly);
  const things = union(glassR, saucer, plate);
  const dG = edgeDist(glass);

  // 1 · lay-in: faint graphite construction
  S.pass("lay", 0);
  let sd = 1;
  layLine(S, [0, tableY], [D, tableY], C.lay, sd++);
  glass.forEach((p, i) => layLine(S, p, glass[(i + 1) % glass.length], C.lay, sd++));
  [saucerC, plateC].forEach((e) => contour(S, ring(...e), { w: 1, col: C.lay, a: 0.4, seed: sd++, closed: true, seg: 90 }));
  buns.forEach((b) => contour(S, b, { w: 1, col: C.lay, a: 0.4, seed: sd++, closed: true, seg: 80 }));

  // 2 · the wall: soft sage, warm patch where the window light lands (upper left), darker to the right
  S.pass("wall", 0);
  const wall = minus(poly([[-10, -10], [D + 10, -10], [D + 10, tableY], [-10, tableY]]), glassR);
  hatch(S, wall, { ang: ANG, gap: 3.4, len: 40, w: 1.5, col: C.wall, a: 0.6, seed: 100, dens: (x, y) => 0.25 + 0.55 * smoothstep(150, 1000, Math.hypot(x - 120, y - 120)) });
  hatch(S, minus(ellipseR(230, 230, 300, 240), glassR), { ang: ANG + 0.3, gap: 4, len: 30, w: 1.4, col: C.wallWarm, a: 0.5, seed: 101, dens: (x, y) => 1 - smoothstep(60, 300, Math.hypot(x - 230, y - 230)) });

  // 3 · the table: brown planks, grain, lighter near the window
  S.pass("wood", 1);
  const table = minus(poly([[-10, tableY], [D + 10, tableY], [D + 10, D + 10], [-10, D + 10]]), things);
  hatch(S, table, { ang: ANG, gap: 2.8, len: 34, w: 1.6, col: C.wood, a: 0.75, seed: 200, dens: (x) => 0.55 + 0.35 * smoothstep(0, D, x) });
  [700, 800, 905, 1010].forEach((y, i) => contour(S, [[-10, y], [300, y + 4], [700, y - 3], [D + 10, y + 2]], { w: 1.3, col: C.grain, a: 0.6, seed: 210 + i, seg: 70, keep: (x, yy) => !things.has(x, yy), skip: 0.15 }));
  // cast shadows to the right
  hatch(S, minus(union(ellipseR(560, 676, 130, 26), ellipseR(905, 770, 150, 40)), things), { ang: ANG - 0.5, gap: 2.6, len: 22, w: 1.4, col: C.shadow, a: 0.7, seed: 220 });

  // 4 · glass & coffee: cool glass, black coffee, foam ring
  S.pass("coffee", 1);
  hatch(S, minus(glassR, poly(coffee)), { ang: ANG, gap: 3.2, len: 18, w: 1.2, col: C.glassC, a: 0.5, seed: 300, dens: (x) => 0.3 + 0.6 * smoothstep(380, 505, x) });
  hatch(S, poly(coffee), { ang: ANG, gap: 2.2, len: 24, w: 1.7, col: C.coffee, a: 0.95, seed: 301, dens: (x, y) => 0.7 + 0.3 * smoothstep(370, 500, x) - 0.15 * (1 - smoothstep(0, 18, dG(x, y))) });
  hatch(S, ellipseR(430, coffeeTop + 4, 74, 9), { ang: ANG + 0.6, gap: 2.4, len: 10, w: 1.3, col: C.foam, a: 0.8, seed: 302 });
  hatch(S, minus(saucer, glassR), { ang: ANG, gap: 3, len: 20, w: 1.3, col: C.plate, a: 0.6, seed: 303, dens: (x) => 0.3 + 0.6 * smoothstep(300, 580, x) });

  // 5 · plate & pisang goreng
  S.pass("bun", 1);
  hatch(S, minus(plate, ...bunR), { ang: ANG, gap: 3.2, len: 22, w: 1.3, col: C.plate, a: 0.55, seed: 400, dens: (x) => 0.25 + 0.6 * smoothstep(560, 960, x) });
  bunR.forEach((b, i) => hatch(S, b, { ang: ANG, gap: 2.4, len: 16, w: 1.6, col: C.bun, a: 0.9, seed: 410 + i }));

  // 6 · second layer: crust browns on the shade side of each pisang, coffee deepened at its right
  S.pass("layer", 1);
  buns.forEach((b, i) => { const dB = edgeDist(b), cx = b.reduce((s, p) => s + p[0], 0) / b.length; hatch(S, bunR[i], { ang: ANG + 0.5, gap: 2.6, len: 12, w: 1.5, col: C.bunDk, a: 0.85, seed: 500 + i, dens: (x, y) => { const cy = b.reduce((s2, p) => s2 + p[1], 0) / b.length; return 0.25 + 0.55 * smoothstep(cx - 30, cx + 70, x) + 0.35 * smoothstep(cy - 10, cy + 25, y) + 0.5 * (1 - smoothstep(0, 9, dB(x, y))); } }); });
  hatch(S, poly(coffee), { ang: ANG + 0.8, gap: 2.6, len: 18, w: 1.5, col: C.coffeeDk, a: 0.85, seed: 510, dens: (x) => smoothstep(420, 500, x) });

  // 7 · darks: cross-hatch shadow cores; burnt tips and crumbs
  S.pass("darks", 2);
  hatch(S, minus(ellipseR(560, 676, 110, 20), things), { ang: ANG + 1.3, gap: 2.4, len: 16, w: 1.5, col: C.sepia, a: 0.7, seed: 600 });
  hatch(S, minus(ellipseR(900, 772, 120, 30), things), { ang: ANG + 1.3, gap: 2.4, len: 16, w: 1.5, col: C.sepia, a: 0.6, seed: 601 });
  buns.forEach((b, i) => { const r = 6 + i; for (let k = 0; k < 14; k++) { const p = b[(k * 7 + r) % b.length], q = [p[0] + Math.sin(k * 3.1 + i) * 14, p[1] + Math.cos(k * 2.3) * 7] as P; if (bunR[i].has(q[0], q[1])) dot(S, q[0], q[1], 2.4, C.bunBurnt, 0.85); } });

  // 8 · line: broken sepia contours, heavier on the shade (right) side; glass facets
  S.pass("line", 1);
  const heavy = (x: number) => x > 430;
  contour(S, [...glass, glass[0]], { w: 1.6, col: C.sepia, a: 0.85, seed: 700, smooth: false });
  [392, 430, 468].forEach((x, i) => S.line([[x, 362], [x + (i - 1) * 3, 648]], 1.0, C.glassDk, 0.55));
  contour(S, ring(...saucerC), { w: 1.4, col: C.sepia, a: 0.8, seed: 702, closed: true, keep: (x, y) => !glassR.has(x, y) || heavy(x) });
  contour(S, ring(...plateC), { w: 1.4, col: C.sepia, a: 0.8, seed: 703, closed: true });
  contour(S, ring(plateC[0], plateC[1] + 6, plateC[2] - 40, plateC[3] - 14), { w: 1.0, col: C.plateDk, a: 0.6, seed: 704, closed: true, keep: (x, y) => !bunR.some((b) => b.has(x, y)) });
  buns.forEach((b, i) => contour(S, b, { w: 1.4, col: C.bunBurnt, a: 0.85, seed: 710 + i, closed: true, }));

  // 9 · steam: three light grey wisps rising from the cup — the coffee is hot, the day begins
  S.pass("steam", 0);
  [400, 432, 462].forEach((x, i) => contour(S, steam(x, i * 1.7), { w: 1.3, col: C.steam, a: 0.55, seed: 800 + i, seg: 50 }));
  return S;
};

// 300 frames = 10 s at 30 fps: draws 0–255, holds the finished sheet for 1.5 s.
const CUES: Cue[] = [
  { pass: "lay", start: 5, end: 30 },
  { pass: "wall", start: 35, end: 70 },
  { pass: "wood", start: 75, end: 110 },
  { pass: "coffee", start: 115, end: 150 },
  { pass: "bun", start: 155, end: 180 },
  { pass: "layer", start: 185, end: 210 },
  { pass: "darks", start: 215, end: 230 },
  { pass: "line", start: 235, end: 250 },
  { pass: "steam", start: 250, end: 255 },
];
const N = 300;

const R = replay({ D, ang: ANG, paper: PAPER, sheet: draw, cues: CUES, key: "kopiWarung-v1", view: { zoom: 1.24, cx: 600, cy: 520 } });

export const contoh: Film = {
  meta: { title: "Kopi pagi di warung · pensil warna", W: 1080, H: 1080, fps: 30, bpm: 120, durationFrames: N, raster: "cpu", kind: "drawing", holds: [[N - 45, N]] },
  assets: { images: {} },
  shots: [{ id: "drawing", start: 0, end: N, draw: (ctx, f, env) => R.draw(ctx, f, env) }],
};
