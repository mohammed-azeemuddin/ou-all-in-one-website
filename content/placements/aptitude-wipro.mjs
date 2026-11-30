/**
 * Quantitative topics on the Wipro list that the other companies rarely ask: logarithms, surds and
 * indices, algebra and coordinate geometry. Original questions; every answer is computed.
 */
import { gcd, int, mcq, numMcq, pick, shuffle } from './lib.mjs';

/** A number written inside a formula: negatives in brackets. */
const P = (v) => (v < 0 ? `(${v})` : `${v}`);
const root = (d) => (d === 2 ? 'square root' : d === 3 ? 'cube root' : `${d}th root`);
const frac = (n, d) => { const g = gcd(n, d); const a = n / g, b = d / g; return b === 1 ? `${a}` : `${a}/${b}`; };

export const logarithms = (r) =>
  pick(r, [
    () => {
      const b = pick(r, [2, 3, 5, 10]), k = int(r, 2, b === 2 ? 8 : 4);
      return numMcq(r, { q: `What is the value of log${sub(b)} ${b ** k}?`, ans: k, near: [k + 1, k - 1, b * k, k + 2].filter((x) => x > 0), ex: `${b ** k} = ${b}^${k}, so log${sub(b)} ${b ** k} = ${k}.` });
    },
    () => {
      const [a, c] = pick(r, [[25, 4], [50, 2], [125, 8], [20, 5], [250, 4]]);
      const ans = Math.log10(a * c);
      return numMcq(r, { q: `What is the value of log₁₀ ${a} + log₁₀ ${c}?`, ans, near: [ans + 1, ans - 1, ans * 2, Math.round(Math.log10(a + c) * 100) / 100], ex: `log a + log b = log(ab) = log₁₀ (${a} × ${c}) = log₁₀ ${a * c} = ${ans}.` });
    },
    () => {
      const [a, b, c] = pick(r, [[2, 3, 8, 3], [3, 5, 9, 2], [2, 7, 16, 4], [5, 2, 25, 2], [3, 4, 27, 3]]);
      const ans = Math.round(Math.log(c) / Math.log(a));
      return numMcq(r, { q: `What is the value of log${sub(a)} ${b} × log${sub(b)} ${c}?`, ans, near: [ans + 1, ans - 1, b, ans * 2].filter((x) => x > 0), ex: `Chain rule: logₐ b × log_b c = logₐ c. So the product is log${sub(a)} ${c} = ${ans}, since ${a}^${ans} = ${c}.` });
    },
    () => {
      const [base, num, n, d] = pick(r, [[4, 8, 3, 2], [8, 4, 2, 3], [9, 27, 3, 2], [27, 9, 2, 3], [16, 8, 3, 4], [25, 125, 3, 2]]);
      return mcq(r, { q: `What is the value of log${sub(base)} ${num}?`, correct: frac(n, d), wrong: [frac(d, n), `${n}`, `${d}`, frac(n + 1, d)], ex: `Write both as powers of the same base: ${base} and ${num} are powers of ${Math.round(Math.pow(base, 1 / d))}. log${sub(base)} ${num} = ${n}/${d}.` });
    },
    () => {
      const x = int(r, 2, 6), k = int(r, 2, 4);
      return numMcq(r, { q: `If log_x ${x ** k} = ${k}, what is x?`, ans: x, near: [x + 1, x - 1, x * 2, k].filter((v) => v > 1 && v !== x), ex: `log_x ${x ** k} = ${k} means x^${k} = ${x ** k}, so x = ${x}.` });
    },
    () => {
      const k = int(r, 1, 4);
      return numMcq(r, { q: `What is the value of log₁₀ 0.${'0'.repeat(k - 1)}1?`, ans: -k, f: (v) => `${v}`, near: [k, -k - 1, -k + 1, 1 / k].map((v) => Math.round(v * 100) / 100), ex: `0.${'0'.repeat(k - 1)}1 = 10^−${k}, so the logarithm is −${k}.` });
    },
  ])();
const SUB = '₀₁₂₃₄₅₆₇₈₉';
function sub(n) { return String(n).split('').map((d) => SUB[d]).join(''); }

export const surdsIndices = (r) =>
  pick(r, [
    () => {
      const a = pick(r, [2, 3, 5]), m = int(r, 2, 7), n = int(r, 2, 6);
      let p; do p = int(r, 1, m + n - 1); while (p === m || p === n);
      const ans = a ** (m + n - p);
      return numMcq(r, { q: `What is the value of ${a}^${m} × ${a}^${n} ÷ ${a}^${p}?`, ans, near: [a ** (m + n - p + 1), a ** (m + n - p - 1), a ** (m * n - p)].filter((x) => x > 0 && x < 1e7), ex: `Same base: add powers when multiplying, subtract when dividing. ${a}^(${m} + ${n} − ${p}) = ${a}^${m + n - p} = ${ans}.` });
    },
    () => {
      const [b, n, d, ans] = pick(r, [[27, 2, 3, 9], [16, 3, 4, 8], [8, 2, 3, 4], [32, 3, 5, 8], [81, 3, 4, 27], [64, 5, 6, 32], [125, 2, 3, 25]]);
      return numMcq(r, { q: `What is the value of ${b}^(${n}/${d})?`, ans, near: [ans * 2, ans / (ans > 4 ? 2 : 1) + 1, b / d, Math.round(Math.sqrt(b))].filter((x) => x > 0 && x !== ans).map(Math.round), ex: `${b}^(${n}/${d}) = (${root(d)} of ${b})^${n} = ${Math.round(Math.pow(b, 1 / d))}^${n} = ${ans}.` });
    },
    () => {
      const a = pick(r, [2, 3, 5]), x = int(r, 1, 4), k = int(r, 1, 2);
      return numMcq(r, { q: `If ${a}^(x + ${k}) = ${a ** (x + k)}, what is x?`, ans: x, near: [x + 1, x + k, x + 2, x - 1].filter((v) => v > 0 && v !== x), ex: `${a ** (x + k)} = ${a}^${x + k}, so x + ${k} = ${x + k} and x = ${x}.` });
    },
    () => {
      const out = int(r, 2, 9), inside = pick(r, [2, 3, 5, 6, 7]);
      const n = out * out * inside;
      return mcq(r, { q: `Simplify √${n}.`, correct: `${out}√${inside}`, wrong: [`${inside}√${out}`, `${out * inside}√${out}`, `${out}√${inside * 2}`, `${out + 1}√${inside}`], ex: `${n} = ${out * out} × ${inside}, and √${out * out} = ${out}. So √${n} = ${out}√${inside}.` });
    },
    () => {
      const a = int(r, 3, 15), b = int(r, 1, a - 1);
      return numMcq(r, { q: `What is the value of (√${a} + √${b})(√${a} − √${b})?`, ans: a - b, near: [a + b, a * b, a - b + 2, a - b - 1].filter((x) => x > 0 && x !== a - b), ex: `(x + y)(x − y) = x² − y², so the product is ${a} − ${b} = ${a - b}.` });
    },
  ])();

export const algebra = (r) =>
  pick(r, [
    () => {
      const k = int(r, 3, 9);
      return numMcq(r, { q: `If x + 1/x = ${k}, what is x² + 1/x²?`, ans: k * k - 2, near: [k * k, k * k + 2, 2 * k, k * k - 1], ex: `Square both sides: x² + 2 + 1/x² = ${k * k}, so x² + 1/x² = ${k * k} − 2 = ${k * k - 2}.` });
    },
    () => {
      const a = int(r, 2, 12), b = int(r, 1, 12);
      return numMcq(r, { q: `If a + b = ${a + b} and ab = ${a * b}, what is a² + b²?`, ans: a * a + b * b, near: [(a + b) ** 2, (a + b) ** 2 + 2 * a * b, a * a + b * b + 2, a * b * 2], ex: `a² + b² = (a + b)² − 2ab = ${(a + b) ** 2} − ${2 * a * b} = ${a * a + b * b}.` });
    },
    () => {
      const p = int(r, 1, 9), q = int(r, 1, 9);
      if (p === q) return algebra(r);
      return mcq(r, { q: `What are the roots of x² − ${p + q}x + ${p * q} = 0?`, correct: `${Math.min(p, q)} and ${Math.max(p, q)}`, wrong: [`−${Math.min(p, q)} and −${Math.max(p, q)}`, `${Math.min(p, q)} and ${Math.max(p, q) + 1}`, `1 and ${p * q}`, `${p + q} and ${p * q}`].filter((w) => w !== `${Math.min(p, q)} and ${Math.max(p, q)}`), ex: `Find two numbers that add to ${p + q} and multiply to ${p * q}: ${p} and ${q}. So (x − ${p})(x − ${q}) = 0 and x = ${p} or ${q}.` });
    },
    () => {
      const s = int(r, 3, 15), pr = int(r, 2, 40);
      const which = pick(r, ['sum', 'product']);
      return numMcq(r, { q: `For the equation x² − ${s}x + ${pr} = 0, what is the ${which} of the roots?`, ans: which === 'sum' ? s : pr, near: [which === 'sum' ? pr : s, which === 'sum' ? -s : -pr, s + 1, pr + 1].filter((x) => x > 0), ex: `For ax² + bx + c = 0, sum of roots = −b/a and product = c/a. Here a = 1, b = −${s}, c = ${pr}: sum = ${s}, product = ${pr}.` });
    },
    () => {
      const a = int(r, 1, 6), b = int(r, 1, 6);
      const s = a + b, p = a * b;
      return numMcq(r, { q: `If a + b = ${s} and ab = ${p}, what is a³ + b³?`, ans: a ** 3 + b ** 3, near: [s ** 3, s ** 3 + 3 * p * s, a ** 3 + b ** 3 + p, s * p], ex: `a³ + b³ = (a + b)³ − 3ab(a + b) = ${s ** 3} − 3 × ${p} × ${s} = ${s ** 3} − ${3 * p * s} = ${a ** 3 + b ** 3}.` });
    },
    () => {
      const x = int(r, 2, 20), a = int(r, 2, 6), b = int(r, 1, a - 1), c = int(r, 1, 20);
      const d = a * x - c - b * x;
      return numMcq(r, { q: `Solve for x: ${a}x − ${c} = ${b}x ${d >= 0 ? '+' : '−'} ${Math.abs(d)}.`, ans: x, near: [x + 1, x - 1, x + 2, -x], ex: `Move the x terms to one side: ${a}x − ${b}x = ${Math.abs(d)} ${d >= 0 ? '+' : '−'} ... so ${a - b}x = ${c + d}, and x = ${x}.`.replace(`${Math.abs(d)} ${d >= 0 ? '+' : '−'} ... `, `${c} ${d >= 0 ? '+' : '−'} ${Math.abs(d)}, `) });
    },
  ])();

const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]];
export const coordinateGeometry = (r) =>
  pick(r, [
    () => {
      const [a, b, c] = pick(r, TRIPLES);
      const x1 = int(r, -5, 5), y1 = int(r, -5, 5);
      const [dx, dy] = shuffle(r, [a, b]).map((v) => (r() < 0.5 ? v : -v));
      return numMcq(r, { q: `What is the distance between the points (${x1}, ${y1}) and (${x1 + dx}, ${y1 + dy})?`, ans: c, near: [a + b, c + 1, c - 1, Math.abs(dx) + Math.abs(dy) - 1].filter((x) => x > 0 && x !== c), ex: `Distance = √[(x₂ − x₁)² + (y₂ − y₁)²] = √[${P(dx)}² + ${P(dy)}²] = √${dx * dx + dy * dy} = ${c}.` });
    },
    () => {
      const x1 = int(r, -8, 8), y1 = int(r, -8, 8), x2 = x1 + 2 * int(r, -5, 5), y2 = y1 + 2 * int(r, -5, 5);
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return mcq(r, { q: `What is the midpoint of the line joining (${x1}, ${y1}) and (${x2}, ${y2})?`, correct: `(${mx}, ${my})`, wrong: [`(${my}, ${mx})`, `(${x2 - x1}, ${y2 - y1})`, `(${mx + 1}, ${my})`, `(${mx}, ${my - 1})`], ex: `Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2) = ((${P(x1)} + ${P(x2)})/2, (${P(y1)} + ${P(y2)})/2) = (${mx}, ${my}).` });
    },
    () => {
      const x1 = int(r, -6, 6), y1 = int(r, -6, 6);
      let dx; do dx = int(r, -6, 6); while (dx === 0);
      const dy = int(r, -9, 9);
      const s = frac(Math.abs(dy), Math.abs(dx));
      const sign = dy * dx < 0 ? '−' : '';
      const correct = dy === 0 ? '0' : `${sign}${s}`;
      return mcq(r, { q: `What is the slope of the line through (${x1}, ${y1}) and (${x1 + dx}, ${y1 + dy})?`, correct, wrong: [dy === 0 ? '1' : `${sign ? '' : '−'}${s}`, dy === 0 ? 'Undefined' : `${sign}${frac(Math.abs(dx), Math.abs(dy))}`, `${dy + dx}`, '2', '−1'].filter((w) => w !== correct), ex: `Slope = (y₂ − y₁)/(x₂ − x₁) = ${dy}/${P(dx)}${dy === 0 ? ' = 0 (a horizontal line)' : ` = ${correct}`}.` });
    },
    () => {
      const pts = [[int(r, -5, 5), int(r, -5, 5)], [int(r, -5, 5), int(r, -5, 5)], [int(r, -5, 5), int(r, -5, 5)]];
      const A2 = Math.abs(pts[0][0] * (pts[1][1] - pts[2][1]) + pts[1][0] * (pts[2][1] - pts[0][1]) + pts[2][0] * (pts[0][1] - pts[1][1]));
      if (A2 === 0) return coordinateGeometry(r);
      const ans = A2 / 2;
      return numMcq(r, { q: `What is the area of the triangle with vertices (${pts[0]}), (${pts[1]}) and (${pts[2]})?`.replace(/\((-?\d+),(-?\d+)\)/g, '($1, $2)'), ans, f: (v) => `${v} sq. units`, near: [A2, ans + 1, ans + 2, Math.max(0.5, ans - 1)], ex: `Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)| = ½ × ${A2} = ${ans} square units.` });
    },
    () => {
      const m = int(r, 1, 3), n = int(r, 1, 3), x1 = int(r, -6, 6), y1 = int(r, -6, 6);
      const kx = int(r, -3, 3), ky = int(r, -3, 3);
      const x2 = x1 + (m + n) * kx, y2 = y1 + (m + n) * ky;
      const px = (m * x2 + n * x1) / (m + n), py = (m * y2 + n * y1) / (m + n);
      return mcq(r, { q: `Find the point that divides the line joining (${x1}, ${y1}) and (${x2}, ${y2}) internally in the ratio ${m} : ${n}.`, correct: `(${px}, ${py})`, wrong: [`(${(n * x2 + m * x1) / (m + n)}, ${(n * y2 + m * y1) / (m + n)})`, `(${(x1 + x2) / 2}, ${(y1 + y2) / 2})`, `(${px + 1}, ${py})`, `(${px}, ${py + 1})`], ex: `Section formula: ((m·x₂ + n·x₁)/(m + n), (m·y₂ + n·y₁)/(m + n)) = ((${m}×${P(x2)} + ${n}×${P(x1)})/${m + n}, (${m}×${P(y2)} + ${n}×${P(y1)})/${m + n}) = (${px}, ${py}).` });
    },
  ])();
