/**
 * Picture-based reasoning (TCS NQT "visual reasoning", "cube folding, paper cuts and folds",
 * "figural analysis", "Venn diagram DI"). Every figure is drawn as an SVG from the same data
 * the answer is computed from, so the picture and the answer always agree:
 *  - cube nets are folded in code to find opposite faces and to test whether a net forms a cube;
 *  - rotations and mirror images are computed on cell coordinates;
 *  - counting answers use the standard formulas, checked against the drawn lines.
 * Questions carry `svg` (shown under the question); options are letters or short text.
 */
import { int, mcq, numMcq, pick, shuffle } from './lib.mjs';

// ---------- drawing helpers ----------
const LBL = 'font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle"';
const svg = (w, h, body, label) => `<svg class="fig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const frame = (x, y, s, label) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.35"/>${label ? `<text x="${x + s / 2}" y="${y + s + 16}" ${LBL}>${label}</text>` : ''}`;
const qmark = (x, y, s) => `<text x="${x + s / 2}" y="${y + s / 2 + 9}" font-family="system-ui,sans-serif" font-size="28" font-weight="800" fill="currentColor" text-anchor="middle">?</text>`;

// ---------- polyominoes (chiral pentominoes for mirror / odd-one-out / rotation) ----------
const PENTOS = {
  F: [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]],
  L: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3]],
  N: [[1, 0], [1, 1], [0, 2], [1, 2], [0, 3]],
  P: [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]],
  Y: [[1, 0], [0, 1], [1, 1], [1, 2], [1, 3]],
};
const norm = (cells) => {
  const mx = Math.min(...cells.map((c) => c[0])), my = Math.min(...cells.map((c) => c[1]));
  return cells.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
};
const key = (cells) => norm(cells).map((c) => c.join(',')).join(';');
const rot90 = (cells) => norm(cells.map(([x, y]) => [-y, x])); // clockwise on screen (y down)
const flipX = (cells) => norm(cells.map(([x, y]) => [-x, y]));
const flipY = (cells) => norm(cells.map(([x, y]) => [x, -y]));
const shapeKeyAll = (cells) => { const ks = []; let c = cells; for (let i = 0; i < 4; i++) { ks.push(key(c), key(flipX(c))); c = rot90(c); } return ks.sort()[0]; };
const rotN = (cells, n) => { let c = cells; for (let i = 0; i < ((n % 4) + 4) % 4; i++) c = rot90(c); return c; };
/** Draws cells centred in a box. `dot` marks one cell so rotations of symmetric shapes stay readable. */
function cellsSvg(cells, x, y, s, { dot } = {}) {
  const w = Math.max(...cells.map((c) => c[0])) + 1, h = Math.max(...cells.map((c) => c[1])) + 1;
  const u = Math.min((s - 16) / w, (s - 16) / h, 16);
  const ox = x + (s - w * u) / 2, oy = y + (s - h * u) / 2;
  return cells.map(([cx, cy], i) => `<rect x="${ox + cx * u}" y="${oy + cy * u}" width="${u}" height="${u}" fill="currentColor" fill-opacity="${dot === i ? 0.95 : 0.45}" stroke="currentColor" stroke-width="1"/>`).join('');
}

// ---------- cube nets ----------
/** Folds a net (grid cells) onto a cube. Returns the outward normal of each cell's face, or null if two cells land on the same face. */
export function foldNet(cells) {
  const at = new Map(cells.map((c, i) => [c.join(','), i]));
  const neg = (v) => v.map((x) => -x);
  const out = new Array(cells.length).fill(null);
  out[0] = { n: [0, 0, -1], u: [1, 0, 0], v: [0, 1, 0] };
  const queue = [0];
  while (queue.length) {
    const i = queue.shift();
    const { n, u, v } = out[i];
    const [x, y] = cells[i];
    for (const [dx, dy, next] of [
      [1, 0, () => ({ n: u, u: neg(n), v })],
      [-1, 0, () => ({ n: neg(u), u: n, v })],
      [0, 1, () => ({ n: v, u, v: neg(n) })],
      [0, -1, () => ({ n: neg(v), u, v: n })],
    ]) {
      const j = at.get(`${x + dx},${y + dy}`);
      if (j === undefined || out[j]) continue;
      out[j] = next();
      queue.push(j);
    }
  }
  const faces = out.map((f) => f.n.join(','));
  return new Set(faces).size === 6 ? faces : null;
}
// All free hexominoes (35), worked out at load time; the ones that fold into a cube are the 11 nets.
function hexominoes() {
  let level = new Map([[key([[0, 0]]), [[0, 0]]]]);
  for (let size = 1; size < 6; size++) {
    const next = new Map();
    for (const cells of level.values()) {
      for (const [x, y] of cells) {
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          if (cells.some((c) => c[0] === x + dx && c[1] === y + dy)) continue;
          const grown = norm([...cells, [x + dx, y + dy]]);
          const k = shapeKeyAll(grown);
          if (!next.has(k)) next.set(k, grown);
        }
      }
    }
    level = next;
  }
  return [...level.values()];
}
const ALL_HEX = hexominoes();
const NETS = ALL_HEX.filter((c) => foldNet(c));
const NOT_NETS = ALL_HEX.filter((c) => !foldNet(c));
if (ALL_HEX.length !== 35 || NETS.length !== 11) throw new Error(`expected 35 hexominoes and 11 cube nets, got ${ALL_HEX.length} and ${NETS.length}`);
const LETTERS = ['P', 'Q', 'R', 'S', 'T', 'U', 'K', 'M', 'W', 'X'];
/** Folds with cell `base` kept flat as the bottom; returns which label ends up on each face. */
function foldFrom(cells, labels, base) {
  const order = [base, ...cells.map((_, k) => k).filter((k) => k !== base)];
  const faces = foldNet(order.map((k) => cells[k]));
  const NAME = { '0,0,-1': 'bottom', '0,0,1': 'top', '1,0,0': 'right side', '-1,0,0': 'left side', '0,1,0': 'front', '0,-1,0': 'back' };
  const at = {};
  order.forEach((k, idx) => { at[NAME[faces[idx]]] = labels[k]; });
  return at;
}
const foldStory = (at) => `Keep ${at.bottom} flat as the base and fold the other squares up: ${at.front}, ${at['right side']}, ${at.back} and ${at['left side']} become the four sides, and ${at.top} folds over to the top.`;
function netSvg(cells, x, y, s, labels) {
  const w = Math.max(...cells.map((c) => c[0])) + 1, h = Math.max(...cells.map((c) => c[1])) + 1;
  const u = Math.min((s - 10) / w, (s - 10) / h);
  const ox = x + (s - w * u) / 2, oy = y + (s - h * u) / 2;
  return cells.map(([cx, cy], i) => `<rect x="${ox + cx * u}" y="${oy + cy * u}" width="${u}" height="${u}" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>${labels ? `<text x="${ox + cx * u + u / 2}" y="${oy + cy * u + u / 2 + 6}" font-family="system-ui,sans-serif" font-size="${Math.round(u * 0.45)}" font-weight="800" fill="currentColor" text-anchor="middle">${labels[i]}</text>` : ''}`).join('');
}
/** A random orientation of a net (rotate and maybe mirror), so the same 11 nets look different. */
const orient = (r, cells) => { let c = rotN(cells, int(r, 0, 3)); if (r() < 0.5) c = flipX(c); return c; };
/** A six-square shape that does NOT fold into a cube, no wider or taller than 4 squares. */
const badHexomino = (r) => pick(r, NOT_NETS.filter((c) => Math.max(...c.map((p) => p[0])) < 4 && Math.max(...c.map((p) => p[1])) < 4));

export const cubeNets = (r) =>
  pick(r, [
    () => {
      const cells = orient(r, pick(r, NETS));
      const labels = shuffle(r, LETTERS).slice(0, 6);
      const faces = foldNet(cells);
      const i = int(r, 0, 5);
      const j = faces.findIndex((f) => f === faces[i].split(',').map((x) => -Number(x)).join(','));
      const q = mcq(r, { q: `The figure below is folded to make a cube. Which letter will be on the face opposite ${labels[i]}?`, correct: labels[j], wrong: labels.filter((_, k) => k !== i && k !== j), ex: `${foldStory(foldFrom(cells, labels, i))} So ${labels[j]} is opposite ${labels[i]}. (Quick check: two squares in the same row or column with exactly one square between them are always opposite.)` });
      return { ...q, svg: svg(240, 200, netSvg(cells, 20, 10, 200, labels), 'A cube net with lettered faces') };
    },
    () => {
      const cells = orient(r, pick(r, NETS));
      const labels = shuffle(r, LETTERS).slice(0, 6);
      const faces = foldNet(cells);
      const opp = (a) => faces.findIndex((f) => f === faces[a].split(',').map((x) => -Number(x)).join(','));
      const pairs = [];
      for (let a = 0; a < 6; a++) { const b = opp(a); if (a < b) pairs.push([a, b]); }
      let a = int(r, 0, 5), b;
      do b = int(r, 0, 5); while (b === a || opp(a) === b);
      const show = (p) => `${labels[p[0]]} and ${labels[p[1]]}`;
      const q = mcq(r, { q: 'The figure below is folded to make a cube. Which two letters will be on faces that share an edge (next to each other)?', correct: show([a, b]), wrong: pairs.map(show), ex: `${foldStory(foldFrom(cells, labels, 0))} Opposite faces never touch, and the opposite pairs are ${pairs.map(show).join('; ')}. ${show([a, b])} is not one of them, so those two faces share an edge.` });
      return { ...q, svg: svg(240, 200, netSvg(cells, 20, 10, 200, labels), 'A cube net with lettered faces') };
    },
    () => {
      const good = orient(r, pick(r, NETS));
      const bads = [];
      const seen = new Set([shapeKeyAll(good)]);
      while (bads.length < 3) { const b = orient(r, badHexomino(r)); const k = shapeKeyAll(b); if (!seen.has(k)) { seen.add(k); bads.push(b); } }
      const order = shuffle(r, [good, ...bads]);
      const ans = 'ABCD'[order.indexOf(good)];
      const body = order.map((c, k) => frame(10 + (k % 2) * 150, 10 + Math.floor(k / 2) * 160, 135, 'ABCD'[k]) + netSvg(c, 10 + (k % 2) * 150, 10 + Math.floor(k / 2) * 160, 135)).join('');
      return { q: 'Which of these figures can be folded to make a cube?', options: ['A', 'B', 'C', 'D'], a: 'ABCD'.indexOf(ans), ex: `Fold each figure in your mind, square by square. Only ${ans} gives six different faces. In each of the others, two squares fold onto the same face (for example, a 2 × 2 block, or five squares in a row), leaving one face of the cube open.`, svg: svg(305, 330, body, 'Four figures labelled A to D made of six squares') };
    },
  ])();

// ---------- figure series ----------
function arrow(cx, cy, ang, len = 24) {
  const a = (ang * Math.PI) / 180, dx = Math.sin(a), dy = -Math.cos(a);
  const tx = cx + dx * len, ty = cy + dy * len, bx = cx - dx * len, by = cy - dy * len;
  const hx = (s) => tx - dx * 10 + s * -dy * 7, hy = (s) => ty - dy * 10 + s * dx * 7;
  return `<line x1="${bx}" y1="${by}" x2="${tx}" y2="${ty}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><polygon points="${tx},${ty} ${hx(1)},${hy(1)} ${hx(-1)},${hy(-1)}" fill="currentColor"/><circle cx="${bx}" cy="${by}" r="3.5" fill="currentColor"/>`;
}
function dots(cx, cy, n) {
  const cols = Math.ceil(Math.sqrt(n));
  return Array.from({ length: n }, (_, i) => `<circle cx="${cx - ((cols - 1) * 12) / 2 + (i % cols) * 12}" cy="${cy - ((Math.ceil(n / cols) - 1) * 12) / 2 + Math.floor(i / cols) * 12}" r="4" fill="currentColor"/>`).join('');
}
function polygon(cx, cy, sides, rr = 24) {
  if (sides === 0) return `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  const pts = Array.from({ length: sides }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / sides; return `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`; }).join(' ');
  return `<polygon points="${pts}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
}
function quadrants(x, y, s, shaded) {
  const h = s / 2 - 10, ox = x + 10, oy = y + 10;
  const pos = [[0, 0], [1, 0], [1, 1], [0, 1]]; // clockwise from top-left
  return pos.map(([a, b], i) => `<rect x="${ox + a * h}" y="${oy + b * h}" width="${h}" height="${h}" fill="currentColor" fill-opacity="${shaded.includes(i) ? 0.75 : 0}" stroke="currentColor" stroke-width="1.5"/>`).join('');
}
/** Series of 4 figures + ?, then options A–D. `draw(i, x, y, s)` draws state i. */
function seriesQuestion(r, { q, states, answer, wrong, draw, ex, label }) {
  const opts = shuffle(r, [answer, ...wrong]);
  const S = 74, G = 10;
  let body = '';
  states.forEach((st, i) => { body += frame(10 + i * (S + G), 10, S, String(i + 1)) + draw(st, 10 + i * (S + G), 10, S); });
  body += frame(10 + 4 * (S + G), 10, S, '') + qmark(10 + 4 * (S + G), 10, S);
  opts.forEach((st, i) => { body += frame(10 + i * (S + G) + (S + G) / 2, 120, S, 'ABCD'[i]) + draw(st, 10 + i * (S + G) + (S + G) / 2, 120, S); });
  return { q, options: ['A', 'B', 'C', 'D'], a: opts.indexOf(answer), ex: `${ex} The answer is ${'ABCD'[opts.indexOf(answer)]}.`, svg: svg(10 + 5 * (S + G), 230, body, label) };
}
export const visualReasoning = (r) =>
  pick(r, [
    () => {
      const step = pick(r, [45, 90, 135, -45, -90]);
      const a0 = pick(r, [0, 45, 90, 135, 180, 225, 270, 315]);
      const st = [0, 1, 2, 3].map((k) => (((a0 + k * step) % 360) + 360) % 360);
      const ans = (((a0 + 4 * step) % 360) + 360) % 360;
      const cand = [ans + 180, ans + 45, ans - 45, ans + 90, ans - 90, st[3]].map((x) => ((x % 360) + 360) % 360).filter((x, i, a) => x !== ans && a.indexOf(x) === i);
      const dir = step > 0 ? 'clockwise' : 'anticlockwise';
      return seriesQuestion(r, { q: 'Which figure comes next in the series?', states: st, answer: ans, wrong: shuffle(r, cand).slice(0, 3), draw: (a, x, y, s) => arrow(x + s / 2, y + s / 2, a), ex: `The arrow turns ${Math.abs(step)}° ${dir} each time, so the next figure points ${Math.abs(step)}° further ${dir} than figure 4.`, label: 'A series of four arrows and four answer choices' });
    },
    () => {
      const start = int(r, 1, 3), d = int(r, 1, 2);
      const st = [0, 1, 2, 3].map((k) => start + k * d);
      const ans = start + 4 * d;
      return seriesQuestion(r, { q: 'Which figure comes next in the series?', states: st, answer: ans, wrong: [ans - 1, ans + 1, ans + d + 1].filter((x) => x > 0 && x !== ans).slice(0, 3), draw: (n, x, y, s) => dots(x + s / 2, y + s / 2, n), ex: `The number of dots goes up by ${d} each time: ${st.join(', ')}, so the next figure has ${ans} dots.`, label: 'A series of dot figures and four answer choices' });
    },
    () => {
      const start = int(r, 3, 4);
      const st = [0, 1, 2, 3].map((k) => start + k);
      const ans = start + 4;
      return seriesQuestion(r, { q: 'Which figure comes next in the series?', states: st, answer: ans, wrong: [ans - 1, ans + 1, 0], draw: (n, x, y, s) => polygon(x + s / 2, y + s / 2 + 2, n), ex: `Each figure has one more side than the one before (${st.join(', ')} sides), so the next one has ${ans} sides.`, label: 'A series of polygons and four answer choices' });
    },
    () => {
      const step = pick(r, [1, -1, 2]);
      const two = r() < 0.5;
      const s0 = int(r, 0, 3);
      const at = (k) => (two ? [((s0 + k * step) % 4 + 4) % 4, ((s0 + 2 - k) % 4 + 4) % 4] : [((s0 + k * step) % 4 + 4) % 4]);
      const enc = (arr) => [...new Set(arr)].sort().join('');
      const st = [0, 1, 2, 3].map((k) => enc(at(k)));
      const ans = enc(at(4));
      const all = two ? ['0', '1', '2', '3', '01', '02', '03', '12', '13', '23'] : ['0', '1', '2', '3'];
      const wrong = shuffle(r, all.filter((x) => x !== ans)).slice(0, 3);
      const move = two ? `One shaded square moves ${step === 2 ? 'two places' : 'one place'} ${step > 0 ? 'clockwise' : 'anticlockwise'} each time, and the other moves one place anticlockwise.` : `The shaded square moves ${step === 2 ? 'two places' : 'one place'} ${step > 0 ? 'clockwise' : 'anticlockwise'} each time.`;
      return seriesQuestion(r, { q: 'Which figure comes next in the series?', states: st, answer: ans, wrong, draw: (code, x, y, s) => quadrants(x, y, s, code.split('').map(Number)), ex: `${move} (When both land on the same square, only that one square is shaded.)`, label: 'A series of squares with shaded quarters and four answer choices' });
    },
    () => {
      // Odd one out: three rotations of a shape and one mirror image.
      const base = PENTOS[pick(r, Object.keys(PENTOS))];
      const rots = shuffle(r, [0, 1, 2, 3]);
      const odd = int(r, 0, 3);
      const figs = rots.map((k, i) => (i === odd ? rotN(flipX(base), k) : rotN(base, k)));
      const body = figs.map((c, i) => frame(10 + i * 95, 10, 85, 'ABCD'[i]) + cellsSvg(c, 10 + i * 95, 10, 85)).join('');
      return { q: 'Three of these figures are the same shape turned to different positions. Which one is different?', options: ['A', 'B', 'C', 'D'], a: odd, ex: `Turning a shape never changes it into its mirror image. ${'ABCD'[odd]} cannot be turned to match the others: it is their mirror image.`, svg: svg(390, 125, body, 'Four shapes made of squares labelled A to D') };
    },
    () => {
      // Mirror image in a vertical mirror.
      const base = rotN(PENTOS[pick(r, Object.keys(PENTOS))], int(r, 0, 3));
      const ans = flipX(base);
      const cands = [flipY(base), rotN(base, 2), base, rot90(base), rotN(base, 3)].filter((c, i, a) => key(c) !== key(ans) && a.findIndex((d) => key(d) === key(c)) === i);
      const opts = shuffle(r, [ans, ...cands.slice(0, 3)]);
      let body = frame(110, 10, 100, '') + cellsSvg(base, 110, 10, 100) + `<line x1="224" y1="6" x2="224" y2="118" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/><text x="224" y="132" ${LBL}>mirror</text>`;
      opts.forEach((c, i) => { body += frame(10 + i * 92, 150, 82, 'ABCD'[i]) + cellsSvg(c, 10 + i * 92, 150, 82); });
      return { q: 'Which option is the mirror image of the figure on the left, if the mirror is placed along the dashed line?', options: ['A', 'B', 'C', 'D'], a: opts.indexOf(ans), ex: `A vertical mirror swaps left and right but keeps top and bottom where they are. Only ${'ABCD'[opts.indexOf(ans)]} does exactly that; the others are turned or flipped top to bottom.`, svg: svg(380, 255, body, 'A figure, a mirror line and four answer choices') };
    },
    () => {
      // Paper folding and punching.
      const N = 4;
      const kind = pick(r, ['v', 'h', 'vh']);
      // Folded part: v = right half (cols 2-3), h = bottom half (rows 2-3), vh = bottom-right quarter.
      const cx = int(r, 2, 3), cy = kind === 'v' ? int(r, 0, 3) : int(r, 2, 3);
      const px = kind === 'h' ? int(r, 0, 3) : cx;
      const holesOf = (fold, x, y) => {
        const set = new Set([`${x},${y}`]);
        if (fold.includes('v')) for (const k of [...set]) { const [a, b] = k.split(',').map(Number); set.add(`${N - 1 - a},${b}`); }
        if (fold.includes('h')) for (const k of [...set]) { const [a, b] = k.split(',').map(Number); set.add(`${a},${N - 1 - b}`); }
        return [...set].sort().join(';');
      };
      const ans = holesOf(kind, px, cy);
      const cands = [`${px},${cy}`, holesOf(kind === 'v' ? 'h' : 'v', px, cy), holesOf('vh', px, cy), holesOf(kind, px === 3 ? 2 : 3, cy), [`${px},${cy}`, `${px - 2},${cy}`].join(';')]
        .map((s) => s.split(';').sort().join(';'))
        .filter((s, i, a) => s !== ans && a.indexOf(s) === i);
      const opts = shuffle(r, [ans, ...cands.slice(0, 3)]);
      const sheet = (x, y, s, holes) => `<rect x="${x + 8}" y="${y + 8}" width="${s - 16}" height="${s - 16}" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>` + (holes ? holes.split(';').map((h) => { const [a, b] = h.split(',').map(Number); const u = (s - 16) / N; return `<circle cx="${x + 8 + u * a + u / 2}" cy="${y + 8 + u * b + u / 2}" r="${u * 0.22}" fill="none" stroke="currentColor" stroke-width="2"/>`; }).join('') : '');
      const S = 90;
      let body = '';
      // Step 1: sheet with fold line(s).
      body += frame(10, 10, S, '1') + sheet(10, 10, S) + (kind.includes('v') ? `<line x1="${10 + S / 2}" y1="16" x2="${10 + S / 2}" y2="${10 + S - 6}" stroke="currentColor" stroke-dasharray="4 3" stroke-width="1.5"/><text x="${10 + S / 2 - 18}" y="${10 + S / 2 + 4}" font-size="16" fill="currentColor">→</text>` : '') + (kind.includes('h') ? `<line x1="16" y1="${10 + S / 2}" x2="${10 + S - 6}" y2="${10 + S / 2}" stroke="currentColor" stroke-dasharray="4 3" stroke-width="1.5"/><text x="${10 + S / 2 - 4}" y="${10 + S / 2 - 12}" font-size="16" fill="currentColor">↓</text>` : '');
      // Step 2: folded paper with the hole.
      const u = (S - 16) / N;
      const fx = kind.includes('v') ? 10 + S + 20 + 8 + 2 * u : 10 + S + 20 + 8;
      const fy = kind.includes('h') ? 18 + 2 * u : 18;
      const fw = kind.includes('v') ? 2 * u : 4 * u, fh = kind.includes('h') ? 2 * u : 4 * u;
      body += frame(10 + S + 20, 10, S, '2') + `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><circle cx="${10 + S + 20 + 8 + u * px + u / 2}" cy="${18 + u * cy + u / 2}" r="${u * 0.22}" fill="currentColor"/>`;
      body += frame(10 + 2 * (S + 20), 10, S, '') + qmark(10 + 2 * (S + 20), 10, S);
      opts.forEach((h, i) => { body += frame(10 + i * (S + 10), 125, S, 'ABCD'[i]) + sheet(10 + i * (S + 10), 125, S, h); });
      const how = kind === 'v' ? 'folded once along the vertical line (left half onto the right half)' : kind === 'h' ? 'folded once along the horizontal line (top half onto the bottom half)' : 'folded twice: left onto right, then top onto bottom';
      const n = ans.split(';').length;
      return { q: `A square sheet of paper is ${how} and a hole is punched as shown. Which figure shows the sheet when it is unfolded?`, options: ['A', 'B', 'C', 'D'], a: opts.indexOf(ans), ex: `The punch goes through every layer, so it makes ${n} holes. Unfolding reflects the hole across each fold line, so the holes sit in mirror positions on either side of the ${kind === 'vh' ? 'two fold lines' : 'fold line'}. That is option ${'ABCD'[opts.indexOf(ans)]}.`, svg: svg(400, 240, body, 'Paper folding steps and four unfolded sheets') };
    },
    () => {
      // Count triangles: m lines from the apex to the base, h lines parallel to the base.
      const m = int(r, 1, 3), h = int(r, 0, 2);
      const ans = (((m + 2) * (m + 1)) / 2) * (h + 1);
      const A = [120, 12], B = [20, 190], C = [220, 190];
      let body = `<polygon points="${A} ${B} ${C}" fill="none" stroke="currentColor" stroke-width="2"/>`;
      for (let k = 1; k <= m; k++) { const x = 20 + (200 * k) / (m + 1); body += `<line x1="${A[0]}" y1="${A[1]}" x2="${x}" y2="190" stroke="currentColor" stroke-width="1.8"/>`; }
      for (let k = 1; k <= h; k++) { const t = k / (h + 1); const y = 12 + 178 * t; body += `<line x1="${120 - 100 * t}" y1="${y}" x2="${120 + 100 * t}" y2="${y}" stroke="currentColor" stroke-width="1.8"/>`; }
      return { ...numMcq(r, { q: 'How many triangles are there in the figure?', ans, near: [ans - 1, ans + 1, ans + 2, ans - 2, (m + 2) * (h + 1), ((m + 1) * (m + 2)) / 2 + h].filter((x) => x > 0), ex: `Lines from the top corner: ${m + 2} (the two sides and ${m} inside). Any two of them, together with one horizontal line (the base${h ? ` or one of the ${h} inside` : ''}), make a triangle: C(${m + 2}, 2) × ${h + 1} = ${((m + 2) * (m + 1)) / 2} × ${h + 1} = ${ans}.` }), svg: svg(240, 200, body, 'A triangle divided by lines') };
    },
    () => {
      // Count squares in an n × n grid.
      const n = int(r, 2, 5);
      const ans = (n * (n + 1) * (2 * n + 1)) / 6;
      const u = 160 / n;
      let body = '';
      for (let i = 0; i <= n; i++) body += `<line x1="${20 + i * u}" y1="10" x2="${20 + i * u}" y2="170" stroke="currentColor" stroke-width="1.8"/><line x1="20" y1="${10 + i * u}" x2="180" y2="${10 + i * u}" stroke="currentColor" stroke-width="1.8"/>`;
      return { ...numMcq(r, { q: 'How many squares of any size are there in the figure?', ans, near: [n * n, ans - 1, ans + n, ans + 1, n * n + 1].filter((x) => x !== ans), ex: `In an ${n} × ${n} grid there are ${Array.from({ length: n }, (_, k) => `${(n - k) ** 2} of size ${k + 1}`).join(', ')}. Total = ${Array.from({ length: n }, (_, k) => (k + 1) ** 2).join(' + ')} = ${ans}.` }), svg: svg(200, 180, body, `A ${n} by ${n} grid of squares`) };
    },
  ])();

// ---------- Venn diagrams ----------
const vtext = (x, y, t, size = 16) => `<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="700" fill="currentColor" text-anchor="middle">${t}</text>`;
export const vennDiagrams = (r) =>
  pick(r, [
    () => {
      const [A, B] = pick(r, [['Tea', 'Coffee'], ['Cricket', 'Football'], ['Hindi', 'English'], ['Java', 'Python'], ['Dance', 'Music']]);
      const a = int(r, 8, 40), b = int(r, 8, 40), ab = int(r, 3, 20), none = int(r, 2, 15);
      const total = a + b + ab + none;
      const asks = [
        [`How many people like only ${A}?`, a, `Only ${A} is the part of the ${A} circle outside the overlap: ${a}.`],
        [`How many people like ${A}?`, a + ab, `Everyone in the ${A} circle, including the overlap: ${a} + ${ab} = ${a + ab}.`],
        [`How many people like exactly one of the two?`, a + b, `Only ${A} + only ${B} = ${a} + ${b} = ${a + b}.`],
        [`How many people like at least one of the two?`, a + b + ab, `Everyone inside the circles: ${a} + ${ab} + ${b} = ${a + b + ab}.`],
        [`How many people like neither?`, none, `Total − people inside the circles = ${total} − ${a + b + ab} = ${none}.`],
      ];
      const [qq, ans, ex] = pick(r, asks);
      const body = `<rect x="6" y="6" width="308" height="168" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.4"/>${vtext(302, 166, `Total ${total}`, 12).replace('text-anchor="middle"', 'text-anchor="end"')}<circle cx="125" cy="95" r="62" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2"/><circle cx="195" cy="95" r="62" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2"/>${vtext(100, 100, a)}${vtext(160, 100, ab)}${vtext(220, 100, b)}${vtext(95, 26, A, 13)}${vtext(225, 26, B, 13)}`;
      return { ...numMcq(r, { q: `In a survey of ${total} people, the Venn diagram shows how many like ${A} and ${B}. ${qq}`, ans, ex }), svg: svg(320, 180, body, `Venn diagram of ${A} and ${B}`) };
    },
    () => {
      const [A, B, C] = pick(r, [['Maths', 'Physics', 'Chemistry'], ['Bus', 'Train', 'Metro'], ['C', 'Java', 'Python'], ['Reading', 'Sports', 'Music']]);
      const v = { a: int(r, 5, 25), b: int(r, 5, 25), c: int(r, 5, 25), ab: int(r, 2, 12), bc: int(r, 2, 12), ac: int(r, 2, 12), abc: int(r, 1, 8) };
      const asks = [
        ['How many like exactly two of the three?', v.ab + v.bc + v.ac, `Add the three regions where exactly two circles overlap: ${v.ab} + ${v.bc} + ${v.ac} = ${v.ab + v.bc + v.ac}.`],
        ['How many like only one of the three?', v.a + v.b + v.c, `Add the three "only" regions: ${v.a} + ${v.b} + ${v.c} = ${v.a + v.b + v.c}.`],
        [`How many like ${A} and ${B} (with or without ${C})?`, v.ab + v.abc, `The ${A}–${B} overlap has two parts: ${v.ab} (not ${C}) and ${v.abc} (all three). Total ${v.ab + v.abc}.`],
        [`How many like ${C}?`, v.c + v.bc + v.ac + v.abc, `Add every region inside the ${C} circle: ${v.c} + ${v.ac} + ${v.bc} + ${v.abc} = ${v.c + v.bc + v.ac + v.abc}.`],
        ['How many like at least two of the three?', v.ab + v.bc + v.ac + v.abc, `Exactly two (${v.ab} + ${v.bc} + ${v.ac}) plus all three (${v.abc}) = ${v.ab + v.bc + v.ac + v.abc}.`],
      ];
      const [qq, ans, ex] = pick(r, asks);
      const body = `<circle cx="120" cy="85" r="62" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="2"/><circle cx="190" cy="85" r="62" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="2"/><circle cx="155" cy="145" r="62" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="2"/>${vtext(95, 70, v.a)}${vtext(215, 70, v.b)}${vtext(155, 180, v.c)}${vtext(155, 62, v.ab)}${vtext(122, 130, v.ac)}${vtext(188, 130, v.bc)}${vtext(155, 108, v.abc)}${vtext(70, 20, A, 13)}${vtext(240, 20, B, 13)}${vtext(155, 228, C, 13)}`;
      return { ...numMcq(r, { q: `The Venn diagram shows how many students like ${A}, ${B} and ${C}. ${qq}`, ans, ex }), svg: svg(310, 236, body, `Venn diagram of ${A}, ${B} and ${C}`) };
    },
  ])();
