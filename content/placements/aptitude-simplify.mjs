/**
 * Simplification and BODMAS: order of operations, brackets and "of", fractions, decimals, squares and roots,
 * and fill-in-the-blank questions. Original questions; every answer is computed.
 */
import { gcd, int, mcq, numMcq, pick, fmtNum } from './lib.mjs';

/** c√k written the usual way (1√k is √k, and k = 1 is just c). */
const sq = (c, k) => (k === 1 ? `${c}` : c === 1 ? `√${k}` : `${c}√${k}`);
const isSquare = (n) => Number.isInteger(Math.sqrt(n));
const squarefree = (n) => { for (let d = 2; d * d <= n; d++) if (n % (d * d) === 0) return false; return true; };

/** A fraction n/d written in lowest terms ("5" if d divides n). */
const fr = (n, d) => { const g = gcd(Math.abs(n), Math.abs(d)); const a = n / g, b = d / g; return b === 1 ? `${a}` : `${a}/${b}`; };
/** A number inside a sum: negatives in brackets. */
const P = (v) => (v < 0 ? `(${v})` : `${v}`);

const BASIC = [
    // 1. precedence: x and ÷ before + and −
  (r) => {
      const a = int(r, 10, 60), b = int(r, 2, 9), c = int(r, 2, 9), e = int(r, 2, 6), k = int(r, 2, 9);
      const d = e * k, ans = a + b * c - k;
      return numMcq(r, { q: `What is the value of ${a} + ${b} × ${c} − ${d} ÷ ${e}?`, ans, near: [(a + b) * c - k, a + b * c - d, ans + k, ans - 2 * k].filter((x) => x > 0), ex: `Multiplication and division come before addition and subtraction. ${b} × ${c} = ${b * c} and ${d} ÷ ${e} = ${k}. So ${a} + ${b * c} − ${k} = ${ans}.` });
    },
    // 2. brackets, innermost first
  (r) => {
      const a = int(r, 2, 9), b = int(r, 10, 30), c = int(r, 3, 9), d = int(r, 1, c - 1);
      const ans = a * (b + (c - d));
      return numMcq(r, { q: `Simplify: ${a} × {${b} + (${c} − ${d})}`, ans, near: [a * b + c - d, a * (b + c) - d, a * (b + c + d), ans + a], ex: `Work from the innermost bracket outwards: (${c} − ${d}) = ${c - d}; then {${b} + ${c - d}} = ${b + c - d}; then ${a} × ${b + c - d} = ${ans}.` });
    },
    // 3. x and ÷ go left to right
  (r) => {
      const b = int(r, 2, 9), c = pick(r, [2, 3, 4, 5, 6]), k = int(r, 2, 9);
      const a = b * c * k, ans = (a / b) * c;
      return numMcq(r, { q: `What is the value of ${a} ÷ ${b} × ${c}?`, ans, near: [k, ans + c, ans - c, a / b], ex: `Division and multiplication have the same rank, so work from left to right: ${a} ÷ ${b} = ${a / b}, then × ${c} = ${ans}. (Doing ${b} × ${c} first would wrongly give ${k}.)` });
    },
    // 4. "of" with fractions
  (r) => {
      const [p1, q1] = pick(r, [[3, 4], [2, 3], [3, 5], [5, 6], [2, 5], [3, 8], [4, 7]]);
      let p2, q2; do [p2, q2] = pick(r, [[1, 2], [2, 3], [3, 4], [4, 5], [1, 3], [3, 5]]); while (q1 === q2);
      const n = q1 * q2 * int(r, 2, 6);
      const ans = (n * p1 * p2) / (q1 * q2);
      return numMcq(r, { q: `What is ${p1}/${q1} of ${p2}/${q2} of ${n}?`, ans, near: [ans + n / (q1 * q2), (n * p1) / q1, (n * p2) / q2, ans * 2].map(Math.round), ex: `"of" means multiply. ${p1}/${q1} × ${p2}/${q2} × ${n}. Cancel before multiplying: ${n} ÷ ${q1 * q2} = ${n / (q1 * q2)}, then × ${p1 * p2} = ${ans}.` });
    },
    // 5. "of" comes before ÷ and −
  (r) => {
      const [p, q] = pick(r, [[1, 4], [1, 2], [3, 4], [2, 5], [1, 5], [3, 5]]);
      const d = pick(r, [2, 4, 5]), n = q * d * int(r, 2, 6);
      const part = (p * n) / q, a = int(r, 2, 6) * 50 + part;
      const ans = a - part / d;
      return numMcq(r, { q: `Simplify: ${a} − ${p}/${q} of ${n} ÷ ${d}`, ans, near: [a - part, (a - part) / d, a - part / d + d, a - n / d], ex: `In BODMAS, "of" comes first: ${p}/${q} of ${n} = ${part}. Then ÷ ${d}: ${part} ÷ ${d} = ${part / d}. Finally ${a} − ${part / d} = ${ans}.` });
    },
    // 6. add and subtract fractions
  (r) => {
      const [b, d] = pick(r, [[2, 3], [3, 4], [4, 5], [5, 6], [3, 8], [6, 7], [4, 9], [5, 12]]);
      const a = int(r, 1, b - 1), c = int(r, 1, d - 1);
      const plus = r() < 0.6;
      const n = plus ? a * d + c * b : a * d - c * b, dd = b * d;
      if (n <= 0 || fr(n, dd) === fr(a + c, b + d)) return simplification(r);
      return mcq(r, { q: `Find the value of ${a}/${b} ${plus ? '+' : '−'} ${c}/${d}.`, correct: fr(n, dd), wrong: [fr(plus ? a + c : Math.abs(a - c) || 1, b + d), fr(n + 1, dd), fr(n, dd + b), fr(n + d, dd)], ex: `Use the common denominator ${dd}: ${a}/${b} = ${a * d}/${dd} and ${c}/${d} = ${c * b}/${dd}. So ${a * d}/${dd} ${plus ? '+' : '−'} ${c * b}/${dd} = ${n}/${dd} = ${fr(n, dd)}. Never add the denominators.` });
    },
    // 7. difference of squares
  (r) => {
      const s = pick(r, [50, 100, 200, 60, 80]), dif = 2 * int(r, 3, 15);
      const a = (s + dif) / 2, b = (s - dif) / 2, ans = s * dif;
      return numMcq(r, { q: `What is the value of ${a}² − ${b}²?`, ans, near: [ans + 2 * b, ans - 100, a * a - b, (a - b) ** 2], ex: `a² − b² = (a + b)(a − b). Here ${a} + ${b} = ${s} and ${a} − ${b} = ${dif}, so the answer is ${s} × ${dif} = ${ans}. No squaring needed.` });
    },
    // 8. squares near a round number
  (r) => {
      const base = pick(r, [50, 100, 200]), x = int(r, 1, base === 50 ? 6 : 9), up = r() < 0.5;
      const n = up ? base + x : base - x, ans = n * n;
      return numMcq(r, { q: `What is the value of ${n}²?`, ans, near: [ans + 2 * x, ans - 2 * x, ans + x * x, base * base + (up ? -1 : 1) * 2 * x * base + 2 * x], ex: `${n} = ${base} ${up ? '+' : '−'} ${x}, so ${n}² = ${base}² ${up ? '+' : '−'} 2 × ${base} × ${x} + ${x}² = ${base * base} ${up ? '+' : '−'} ${2 * base * x} + ${x * x} = ${ans}.` });
    },
    // 9. decimals
  (r) => {
      const a = int(r, 2, 9), b = int(r, 2, 9), c = pick(r, [1, 2, 4, 5, 6, 8, 3]);
      if ((a * b) % c !== 0) return simplification(r);
      const ans = (a * b) / c;
      return numMcq(r, { q: `What is the value of ${fmtNum(a / 10)} × ${fmtNum(b / 10)} ÷ ${fmtNum(c / 100)}?`, ans, near: [ans / 10, ans * 10, ans + 1, ans - 1].filter((x) => x > 0), ex: `Write the decimals as fractions: ${a}/10 × ${b}/10 ÷ ${c}/100 = (${a} × ${b})/100 × 100/${c} = ${a * b}/${c} = ${fmtNum(ans)}. The two hundreds cancel.` });
    },
    // 10. fill in the blank
  (r) => {
      const pc = pick(r, [20, 25, 40, 50, 60, 75]), n = pick(r, [80, 120, 160, 200, 240, 320, 400]);
      const part = (pc * n) / 100, add = int(r, 3, 30) * 5, total = part + add;
      return numMcq(r, { q: `What value should replace the question mark? ${pc}% of ${n} + ? = ${total}`, ans: add, near: [add + 10, add - 5, total - n, part], ex: `${pc}% of ${n} = ${part}. So ? = ${total} − ${part} = ${add}.` });
    },
    // 11. square roots
  (r) => {
      const k = pick(r, [2, 3, 5, 6, 7]), s = int(r, 2, 4), t = int(r, 2, 5);
      const x = k * s * s, y = k * t * t, ans = k * s * t;
      return numMcq(r, { q: `What is the value of √${x} × √${y}?`, ans, near: [ans + k, Math.round(Math.sqrt(x * y)) + 1, s * t, ans * 2], ex: `√${x} × √${y} = √(${x} × ${y}) = √${x * y} = ${ans}. (Or: √${x} = ${s}√${k} and √${y} = ${t}√${k}, so the product is ${s * t} × ${k} = ${ans}.)` });
    },
    // 12. sign trap with a bracket
  (r) => {
      const a = int(r, 30, 90), b = int(r, 10, 40), c = int(r, 2, b - 1);
      const ans = a - (b - c);
      return numMcq(r, { q: `Simplify: ${a} − (${b} − ${c})`, ans, near: [a - b - c, a - b + c + c, a + b - c, a - b], ex: `A minus sign before a bracket flips every sign inside it: ${a} − ${b} + ${c} = ${ans}. (Not ${a} − ${b} − ${c}.)` });
    },
    // 13. percent and fraction mixed
  (r) => {
      const [p, q] = pick(r, [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5]]);
      const pc = pick(r, [10, 20, 25, 50]), n = pick(r, [400, 800, 1200, 1600, 2000]);
      const ans = (pc * ((p * n) / q)) / 100;
      if (!Number.isInteger(ans)) return simplification(r);
      return numMcq(r, { q: `What is ${pc}% of ${p}/${q} of ${n}?`, ans, near: [ans * 2, ans / 2, (pc * n) / 100, (p * n) / q], ex: `${p}/${q} of ${n} = ${(p * n) / q}. Then ${pc}% of ${(p * n) / q} = ${pc}/100 × ${(p * n) / q} = ${ans}.` });
    },
];

// ---------- formulae: identities, surds, roots, quick multiplication ----------
const FORMULA = [
  // a² + b² from a + b and ab
  (r) => {
    const a = int(r, 2, 9), b = int(r, 1, 8);
    const sum = a + b, prod = a * b, ans = a * a + b * b;
    return numMcq(r, { q: `If a + b = ${sum} and ab = ${prod}, what is a² + b²?`, ans, near: [sum * sum, sum * sum + 2 * prod, ans + prod, ans - 2], ex: `(a + b)² = a² + 2ab + b², so a² + b² = (a + b)² − 2ab = ${sum * sum} − ${2 * prod} = ${ans}.` });
  },
  // a² + b² from a − b and ab
  (r) => {
    const a = int(r, 4, 12), b = int(r, 1, a - 1);
    const dif = a - b, prod = a * b, ans = a * a + b * b;
    return numMcq(r, { q: `If a − b = ${dif} and ab = ${prod}, what is a² + b²?`, ans, near: [dif * dif, dif * dif - 2 * prod > 0 ? dif * dif - 2 * prod : ans + 4, ans + prod, ans - 2], ex: `(a − b)² = a² − 2ab + b², so a² + b² = (a − b)² + 2ab = ${dif * dif} + ${2 * prod} = ${ans}.` });
  },
  // a³ + b³ from a + b and ab
  (r) => {
    const a = int(r, 2, 8), b = int(r, 1, a - 1);
    const sum = a + b, prod = a * b, ans = a ** 3 + b ** 3;
    return numMcq(r, { q: `If a + b = ${sum} and ab = ${prod}, what is a³ + b³?`, ans, near: [sum ** 3, sum ** 3 - prod, ans + 3 * prod, ans - sum * prod], ex: `(a + b)³ = a³ + b³ + 3ab(a + b), so a³ + b³ = (a + b)³ − 3ab(a + b) = ${sum ** 3} − 3 × ${prod} × ${sum} = ${sum ** 3} − ${3 * prod * sum} = ${ans}.` });
  },
  // a³ − b³ from a − b and ab
  (r) => {
    const a = int(r, 4, 10), b = int(r, 1, a - 1);
    const dif = a - b, prod = a * b, ans = a ** 3 - b ** 3;
    return numMcq(r, { q: `If a − b = ${dif} and ab = ${prod}, what is a³ − b³?`, ans, near: [dif ** 3, dif ** 3 + prod, ans + dif * prod, ans - 3 * prod], ex: `(a − b)³ = a³ − b³ − 3ab(a − b), so a³ − b³ = (a − b)³ + 3ab(a − b) = ${dif ** 3} + 3 × ${prod} × ${dif} = ${dif ** 3} + ${3 * prod * dif} = ${ans}.` });
  },
  // a² + b² + c²
  (r) => {
    const a = int(r, 1, 6), b = int(r, 2, 7), c = int(r, 3, 8);
    const sum = a + b + c, q2 = a * b + b * c + c * a, ans = a * a + b * b + c * c;
    return numMcq(r, { q: `If a + b + c = ${sum} and ab + bc + ca = ${q2}, what is a² + b² + c²?`, ans, near: [sum * sum, sum * sum - q2, ans + q2, ans + 2], ex: `(a + b + c)² = a² + b² + c² + 2(ab + bc + ca), so a² + b² + c² = ${sum * sum} − 2 × ${q2} = ${sum * sum} − ${2 * q2} = ${ans}.` });
  },
  // x + 1/x  ->  x³ + 1/x³  or  x² + 1/x²
  (r) => {
    const k = int(r, 3, 6);
    if (r() < 0.5) return numMcq(r, { q: `If x + 1/x = ${k}, what is x² + 1/x²?`, ans: k * k - 2, near: [k * k, k * k + 2, 2 * k, k * k - 1], ex: `Square both sides: x² + 2 + 1/x² = ${k * k}, so x² + 1/x² = ${k * k} − 2 = ${k * k - 2}.` });
    const ans = k ** 3 - 3 * k;
    return numMcq(r, { q: `If x + 1/x = ${k}, what is x³ + 1/x³?`, ans, near: [k ** 3, k ** 3 - k, ans + 3, ans + k], ex: `Cube both sides: x³ + 3x + 3/x + 1/x³ = ${k ** 3}, i.e. x³ + 1/x³ + 3(x + 1/x) = ${k ** 3}. So x³ + 1/x³ = ${k ** 3} − 3 × ${k} = ${ans}.` });
  },
  // a + b + c = 0  ->  a³ + b³ + c³ = 3abc
  (r) => {
    const x = int(r, 2, 6); let y; do y = int(r, 2, 7); while (y === x);
    const ans = 3 * x * y * (x + y);
    return numMcq(r, { q: `If a = −${x}, b = −${y} and c = ${x + y}, what is a³ + b³ + c³?`, ans, near: [ans + 3 * x * y, ans - x * y, x * y * (x + y), ans * 2], ex: `a + b + c = −${x} − ${y} + ${x + y} = 0, and when a + b + c = 0, a³ + b³ + c³ = 3abc. So the answer is 3 × (−${x}) × (−${y}) × ${x + y} = ${ans}.` });
  },
  // (a − b)(a² + ab + b²) and (a + b)(a² − ab + b²)
  (r) => {
    const a = int(r, 4, 9), b = int(r, 2, a - 1), minus = r() < 0.5;
    const ans = minus ? a ** 3 - b ** 3 : a ** 3 + b ** 3;
    const q = minus ? `What is (a − b)(a² + ab + b²) when a = ${a} and b = ${b}?` : `What is (a + b)(a² − ab + b²) when a = ${a} and b = ${b}?`;
    return numMcq(r, { q, ans, near: [minus ? a ** 3 + b ** 3 : a ** 3 - b ** 3, (a + b) ** 3, ans + a * b, ans - a * b], ex: minus ? `(a − b)(a² + ab + b²) = a³ − b³ = ${a ** 3} − ${b ** 3} = ${ans}.` : `(a + b)(a² − ab + b²) = a³ + b³ = ${a ** 3} + ${b ** 3} = ${ans}.` });
  },
  // (a + b)² − (a − b)² = 4ab
  (r) => {
    const a = int(r, 6, 40), b = int(r, 3, 25);
    const ans = 4 * a * b;
    return numMcq(r, { q: `What is the value of (${a} + ${b})² − (${a} − ${b})²?`, ans, near: [2 * a * b, ans + 2 * b * b, ans + 2 * a * a, ans - 2 * a * b], ex: `(a + b)² − (a − b)² = 4ab. So the answer is 4 × ${a} × ${b} = ${ans}. No squaring needed.` });
  },
  // numbers near a round number: cubes and products
  (r) => {
    const base = pick(r, [10, 100]), x = pick(r, [1, 1, 2]), up = r() < 0.5, n = up ? base + x : base - x;
    const ans = n ** 3;
    return numMcq(r, { q: `What is the value of ${n}³?`, ans, near: [ans + 3 * x * base * base, ans - 3 * x * base * base, base ** 3 + (up ? 1 : -1) * x ** 3, ans + 2 * x], ex: `${n} = ${base} ${up ? '+' : '−'} ${x}, so ${n}³ = ${base}³ ${up ? '+' : '−'} 3 × ${base}² × ${x} + 3 × ${base} × ${x}² ${up ? '+' : '−'} ${x}³ = ${base ** 3} ${up ? '+' : '−'} ${3 * base * base * x} + ${3 * base * x * x} ${up ? '+' : '−'} ${x ** 3} = ${ans}.` });
  },
  (r) => {
    const base = pick(r, [50, 100, 1000]), x = int(r, 1, base === 50 ? 6 : 9);
    const a = base - x, b = base + x, ans = base * base - x * x;
    return numMcq(r, { q: `What is the value of ${a} × ${b}?`, ans, near: [base * base + x * x, ans + 2 * x, ans - 2 * x, base * base], ex: `${a} × ${b} = (${base} − ${x})(${base} + ${x}) = ${base}² − ${x}² = ${base * base} − ${x * x} = ${ans}.` });
  },
  // quick multiplication: x25, x99, x5, numbers ending in 5
  (r) => {
    const kind = pick(r, ['25', '99', '15sq']);
    if (kind === '25') { const n = 4 * int(r, 5, 40), ans = n * 25; return numMcq(r, { q: `What is ${n} × 25?`, ans, near: [ans + 100, ans - 100, ans * 2, n * 20 + n], ex: `× 25 is × 100 ÷ 4. ${n} ÷ 4 = ${n / 4}, then × 100 = ${ans}.` }); }
    if (kind === '99') { const n = int(r, 12, 87), ans = n * 99; return numMcq(r, { q: `What is ${n} × 99?`, ans, near: [ans + n, ans - n, n * 100 + n, ans + 99], ex: `× 99 is × 100 − × 1. ${n} × 100 − ${n} = ${n * 100} − ${n} = ${ans}.` }); }
    const t = int(r, 2, 9), n = 10 * t + 5, ans = n * n;
    return numMcq(r, { q: `What is the value of ${n}²?`, ans, near: [ans + 10, ans - 25, ans + 20, (t * t) * 100 + 25], ex: `For a number ending in 5, multiply the tens digit by the next number and write 25 after it: ${t} × ${t + 1} = ${t * (t + 1)}, so ${n}² = ${t * (t + 1)}25 = ${ans}.` });
  },
  // simplifying surds: c√k sums
  (r) => {
    const k = pick(r, [2, 3, 5, 6, 7]);
    const a = int(r, 2, 6), b = int(r, 2, 6), c = int(r, 1, a + b - 1);
    const ans = a + b - c;
    return mcq(r, { q: `Simplify: √${a * a * k} + √${b * b * k} − √${c * c * k}`, correct: sq(ans, k), wrong: [sq(a + b + c, k), sq(ans + 1, k), sq(Math.abs(a - b - c) || ans + 2, k), `${ans}√${k * 2}`], ex: `√${a * a * k} = ${a}√${k}, √${b * b * k} = ${b}√${k} and √${c * c * k} = ${c}√${k}. Like surds add and subtract like terms: (${a} + ${b} − ${c})√${k} = ${sq(ans, k)}.` });
  },
  // (√a + √b)²
  (r) => {
    let a, b; do { a = int(r, 2, 12); b = int(r, 2, 12); } while (a === b || isSquare(a) || isSquare(b) || !squarefree(a) || !squarefree(b) || !squarefree(a * b));
    const s = a + b;
    return mcq(r, { q: `What is the value of (√${a} + √${b})²?`, correct: `${s} + 2√${a * b}`, wrong: [`${s}`, `${s} + √${a * b}`, `${a * b} + 2√${s}`, `${s} − 2√${a * b}`], ex: `(√${a} + √${b})² = ${a} + 2√${a}√${b} + ${b} = ${s} + 2√${a * b}.` });
  },
  // rationalising 1/(√a − r) where a = r² + 1
  (r) => {
    const rt = int(r, 2, 6), a = rt * rt + 1, minus = r() < 0.5;
    return mcq(r, { q: `Simplify: 1/(√${a} ${minus ? '−' : '+'} ${rt})`, correct: `√${a} ${minus ? '+' : '−'} ${rt}`, wrong: [`√${a} ${minus ? '−' : '+'} ${rt}`, `${rt} − √${a}`, `1/(√${a} ${minus ? '+' : '−'} ${rt})`, `√${a} + ${rt + 1}`], ex: `Multiply the top and bottom by the conjugate (√${a} ${minus ? '+' : '−'} ${rt}). The bottom becomes (√${a})² − ${rt}² = ${a} − ${rt * rt} = 1, so the answer is √${a} ${minus ? '+' : '−'} ${rt}.` });
  },
  // roots of decimals
  (r) => {
    const a = int(r, 2, 9), b = int(r, 2, 9);
    const dec = (v, p) => String(Number(v.toFixed(p)));      // keeps 4 decimal places (fmtNum rounds to 2)
    const x = dec((a * a) / 100, 4), y = dec((b * b) / 10000, 4), ans = a / 10 + b / 100;
    return numMcq(r, { q: `What is the value of √${x} + √${y}?`, ans, near: [ans * 10, ans / 10, a / 10 + b / 10, (a * a + b * b) / 100], ex: `√${x} = ${fmtNum(a / 10)} and √${y} = ${fmtNum(b / 100)}. Count the decimal places: a square with 2 places has a root with 1 place, and 4 places gives 2. Sum = ${fmtNum(a / 10)} + ${fmtNum(b / 100)} = ${fmtNum(ans)}.` });
  },
  // square and cube roots of perfect numbers
  (r) => {
    if (r() < 0.5) { const n = int(r, 21, 99); return numMcq(r, { q: `What is the square root of ${n * n}?`, ans: n, near: [n + 1, n - 1, n + 10, n - 10], ex: `The last digit of ${n * n} is ${(n * n) % 10}, so the root ends in ${[...new Set([n % 10, 10 - (n % 10)])].join(' or ')}. ${n * n} lies between ${Math.floor(n / 10) * 10}² and ${Math.floor(n / 10) * 10 + 10}², so the root is ${n}.` }); }
    const n = int(r, 6, 15);
    return numMcq(r, { q: `What is the cube root of ${n ** 3}?`, ans: n, near: [n + 1, n - 1, n + 2, n - 2], ex: `The last digit of ${n ** 3} is ${(n ** 3) % 10}, which gives the last digit of the root (${n % 10}). ${n ** 3} lies between ${Math.floor(n / 10) * 10}³ and ${Math.floor(n / 10) * 10 + 10}³, so the root is ${n}.` });
  },
];

export const simplification = (r) => (r() < 0.45 ? pick(r, BASIC)(r) : pick(r, FORMULA)(r));

/** The formulae box shown above the questions on the Simplification page (and in its static HTML). */
export const FORMULAE = [
  { title: 'Squares', items: ['(a + b)² = a² + 2ab + b²', '(a − b)² = a² − 2ab + b²', 'a² − b² = (a + b)(a − b)', '(a + b)² + (a − b)² = 2(a² + b²)', '(a + b)² − (a − b)² = 4ab', '(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)'] },
  { title: 'Cubes', items: ['(a + b)³ = a³ + b³ + 3ab(a + b)', '(a − b)³ = a³ − b³ − 3ab(a − b)', 'a³ + b³ = (a + b)(a² − ab + b²)', 'a³ − b³ = (a − b)(a² + ab + b²)', 'a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)', 'If a + b + c = 0, then a³ + b³ + c³ = 3abc'] },
  { title: 'When x + 1/x is given', items: ['x² + 1/x² = (x + 1/x)² − 2', 'x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x)'] },
  { title: 'Surds and roots', items: ['√a × √b = √(ab)', '√(a/b) = √a / √b', '(√a + √b)(√a − √b) = a − b', '(√a + √b)² = a + b + 2√(ab)', '1/(√a − √b) = (√a + √b)/(a − b)  (rationalising)', 'A cube ends in the same digit as its cube root, except 2 ↔ 8 and 3 ↔ 7'] },
  { title: 'BODMAS and quick calculation', items: ['Order: Brackets, Of, Division, Multiplication, Addition, Subtraction', '× and ÷ have the same rank: go left to right', 'a − (b − c) = a − b + c (a minus before a bracket flips the signs)', 'Square of a number ending in 5: n5² = n(n + 1) followed by 25', '× 25 = × 100 ÷ 4;  × 99 = × 100 − the number;  × 5 = × 10 ÷ 2'] },
];
