/**
 * Reasoning question types from the Infosys online test (as listed by preparation sites in 2026):
 * cryptarithmetic, data sufficiency and numerical puzzles. Original questions generated from
 * templates; every answer is computed, and puzzles are checked so that only one answer fits.
 */
import { int, mcq, pick, shuffle } from './lib.mjs';

// ---------- cryptarithmetic ----------
/** All digit assignments (distinct digits, no leading zero) that make `a + b = s` true. */
function solveAdd(a, b, s) {
  const letters = [...new Set((a + b + s).split(''))];
  const lead = new Set([a[0], b[0], s[0]]);
  const val = (w, m) => w.split('').reduce((x, ch) => x * 10 + m[ch], 0);
  const out = [];
  const m = {};
  const used = new Array(10).fill(false);
  (function go(i) {
    if (out.length > 50) return;
    if (i === letters.length) {
      if (val(a, m) + val(b, m) === val(s, m)) out.push({ ...m });
      return;
    }
    for (let d = 0; d <= 9; d++) {
      if (used[d] || (d === 0 && lead.has(letters[i]))) continue;
      used[d] = true;
      m[letters[i]] = d;
      go(i + 1);
      used[d] = false;
    }
  })(0);
  return out;
}
const POOL_LETTERS = 'ABCDEGHKLMNPRSTUWXY';

export const cryptarithmetic = (r) => {
  for (let tries = 0; tries < 60; tries++) {
    const twoPlusTwo = r() < 0.6;
    const x = twoPlusTwo ? int(r, 10, 99) : int(r, 100, 999);
    const y = twoPlusTwo ? int(r, 10, 99) : int(r, 10, 99);
    const s = x + y;
    if (String(s).length <= String(x).length) continue; // the carry into a new digit makes these solvable by reasoning
    const digits = [...new Set(`${x}${y}${s}`.split(''))];
    if (digits.length > 6 || digits.length < 3) continue;
    const letters = shuffle(r, POOL_LETTERS.split('')).slice(0, digits.length);
    const map = Object.fromEntries(digits.map((d, i) => [d, letters[i]]));
    const enc = (n) => String(n).split('').map((d) => map[d]).join('');
    const [A, B, S] = [enc(x), enc(y), enc(s)];
    const sols = solveAdd(A, B, S);
    if (!sols.length) continue;
    // Ask about a letter whose value is the same in every solution.
    const fixed = letters.filter((L) => sols.every((sol) => sol[L] === sols[0][L]));
    if (!fixed.length) continue;
    const L = pick(r, fixed);
    const ans = sols[0][L];
    const wrong = shuffle(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => d !== ans)).slice(0, 3).map(String);
    const first = S[0];
    const lead = `${first} is the carry out of the leftmost column of the addition, so ${first} = 1.`;
    return mcq(r, {
      q: `In the addition below, each letter stands for a different digit and no number starts with 0. What is the value of ${L}?`,
      code: `  ${A.padStart(S.length)}\n+ ${B.padStart(S.length)}\n  ${'-'.repeat(S.length)}\n  ${S}`,
      lang: 'sum',
      correct: String(ans),
      wrong,
      ex: `${lead} One assignment that works: ${A} = ${x}, ${B} = ${y}, ${S} = ${s}. ${sols.length === 1 ? 'It is the only one' : 'Every assignment that works'} gives ${L} = ${ans}.`,
    });
  }
  throw new Error('no cryptarithm');
};

// ---------- data sufficiency ----------
const DS_OPTIONS = [
  'Statement I alone is sufficient, but statement II alone is not',
  'Statement II alone is sufficient, but statement I alone is not',
  'Both statements together are needed; neither alone is sufficient',
  'Each statement alone is sufficient',
];
/** Builds a question with the four standard options in fixed order. `kind` is 'one' (only `good` works), 'both' or 'either'. */
function ds(r, question, good, other, kind, ex) {
  let I = good;
  let II = other;
  let a;
  if (kind === 'one') {
    const swap = r() < 0.5;
    if (swap) [I, II] = [other, good];
    a = swap ? 1 : 0;
  } else a = kind === 'both' ? 2 : 3;
  // Explanations say {G} for the statement that works and {O} for the other one.
  const [g, o] = a === 1 ? ['statement II', 'statement I'] : ['statement I', 'statement II'];
  return {
    q: `Question: ${question}\nStatement I: ${I}\nStatement II: ${II}\nWhich of the following is true?`,
    options: DS_OPTIONS,
    a,
    ex: ex.replace(/\{G\}/g, g).replace(/\{O\}/g, o).replace(/(^|\. )([a-z])/g, (m0, pre, ch) => pre + ch.toUpperCase()),
  };
}
export const dataSufficiency = (r) =>
  pick(r, [
    () => {
      const x = int(r, 6, 40), y = int(r, 2, x - 1);
      return ds(r, 'What is the value of x?', `x + y = ${x + y}`, `x − y = ${x - y}`, 'both', `Neither equation alone fixes x, because y is unknown. Together: adding them gives 2x = ${2 * x}, so x = ${x}. Both are needed.`);
    },
    () => {
      const p = int(r, 22, 45), k = int(r, 3, 12);
      return ds(r, 'What is Ravi\'s present age?', `Five years ago, Ravi was ${p - 5} years old.`, `Ravi is ${k} years older than his sister.`, 'one', `{G} gives Ravi's age directly: ${p - 5} + 5 = ${p}. {O} needs the sister's age, which is not given.`);
    },
    () => {
      const n = int(r, 3, 6), price = int(r, 8, 30);
      return ds(r, 'What is the price of one pen?', `${n} pens cost ₹${n * price}.`, `A pen and a notebook together cost ₹${price + int(r, 20, 60)}.`, 'one', `From {G}, one pen costs ${n * price} ÷ ${n} = ₹${price}. {O} has two unknowns (pen and notebook), so it is not enough.`);
    },
    () => {
      const s = int(r, 4, 15);
      return ds(r, 'What is the area of the square?', `Each side of the square is ${s} cm.`, `The perimeter of the square is ${4 * s} cm.`, 'either', `From I, area = ${s}² = ${s * s} cm². From II, side = ${4 * s} ÷ 4 = ${s} cm, so the area is again ${s * s} cm². Each statement alone is enough.`);
    },
    () => {
      const top = int(r, 5, 20), bottom = int(r, 5, 20);
      return ds(r, 'How many students are there in the class?', `Asha is ${top}th from the top and ${bottom}th from the bottom of the class list.`, `There are ${int(r, 2, 8)} more girls than boys in the class.`, 'one', `From {G}, total = ${top} + ${bottom} − 1 = ${top + bottom - 1}. {O} gives only a difference, not the total.`);
    },
    () => {
      const t = pick(r, [2, 3, 4]), d = t * int(r, 4, 9) * 10;
      return ds(r, 'What is the speed of the train?', `The train covers ${d} km in ${t} hours.`, `The train crosses a pole in ${int(r, 8, 20)} seconds.`, 'one', `From {G}, speed = ${d} ÷ ${t} = ${d / t} km/h. {O} needs the length of the train, which is not given.`);
    },
    () => {
      const a = int(r, 2, 8), b = int(r, 2, 8);
      return ds(r, 'In which direction is P from Q?', `P is ${a} km north of R.`, `R is ${b} km north of Q.`, 'both', `Alone, each statement relates only one of P or Q to R. Together, P is ${a} km north of R and R is ${b} km north of Q, so P is ${a + b} km north of Q. Both are needed.`);
    },
    () => {
      const x = int(r, 3, 20), k = int(r, 1, 9);
      return ds(r, 'Is x greater than y?', `x = y + ${k}`, `x + y = ${2 * x - k}`, 'one', `From {G}, x is ${k} more than y, so yes. {O} gives only the sum, which can be split either way.`);
    },
    () => {
      const total = int(r, 20, 60), ratio = pick(r, [[2, 3], [3, 5], [1, 4], [3, 7], [2, 5]]);
      const part = total - (total % (ratio[0] + ratio[1]));
      return ds(r, 'How many boys are in the group?', `The ratio of boys to girls is ${ratio[0]} : ${ratio[1]}.`, `There are ${part} people in the group.`, 'both', `The ratio alone gives no count, and the total alone gives no split. Together: boys = ${part} × ${ratio[0]}/${ratio[0] + ratio[1]} = ${(part * ratio[0]) / (ratio[0] + ratio[1])}. Both are needed.`);
    },
    () => {
      const r1 = int(r, 2, 9);
      return ds(r, 'What is the radius of the circle?', `The circumference of the circle is ${2 * r1}π cm.`, `The area of the circle is ${r1 * r1}π cm².`, 'either', `From I, 2πr = ${2 * r1}π, so r = ${r1}. From II, πr² = ${r1 * r1}π, so r = ${r1}. Each statement alone is enough.`);
    },
  ])();

// ---------- numerical puzzles ----------
const LO_SHU = [[8, 1, 6], [3, 5, 7], [4, 9, 2]];
const rot = (g) => g[0].map((_, i) => g.map((row) => row[i]).reverse());
const grid = (g) => g.map((row) => row.map((v) => String(v).padStart(3)).join(' ')).join('\n');
const RULES = [
  ['the sum of the four outer numbers', (a, b, c, d) => a + b + c + d],
  ['half the sum of the four outer numbers', (a, b, c, d) => (a + b + c + d) / 2],
  ['(top × bottom) − (left × right)', (a, b, c, d) => a * c - b * d],
  ['(top + bottom) × (left + right)', (a, b, c, d) => (a + c) * (b + d)],
  ['(top × left) + (bottom × right)', (a, b, c, d) => a * d + c * b],
  ['(top + left) − (bottom + right)', (a, b, c, d) => a + d - (b + c)],
];
const fig = (n, [a, b, c, d], centre) => `Figure ${n}: top ${a}, right ${b}, bottom ${c}, left ${d}, centre ${centre}`;
export const numericalPuzzles = (r) =>
  pick(r, [
    () => {
      // Magic square: a transformed Lo Shu square with one cell hidden.
      let g = LO_SHU.map((row) => [...row]);
      for (let k = int(r, 0, 3); k > 0; k--) g = rot(g);
      if (r() < 0.5) g = g.map((row) => [...row].reverse());
      const m = int(r, 1, 4), c = int(r, 0, 12);
      g = g.map((row) => row.map((v) => v * m + c));
      const sum = g[0].reduce((x, y) => x + y, 0);
      const [i, j] = [int(r, 0, 2), int(r, 0, 2)];
      const ans = g[i][j];
      const shown = g.map((row, ri) => row.map((v, ci) => (ri === i && ci === j ? '?' : v)));
      const others = g[i].filter((_, ci) => ci !== j);
      return mcq(r, { q: 'In this grid, every row, every column and both diagonals add up to the same total. Find the missing number.', code: grid(shown), lang: 'grid', correct: String(ans), wrong: [String(ans + m), String(ans - m), String(ans + 2 * m), String(sum - others[0]), String(ans + 3)], ex: `Every complete row adds up to ${sum}. In row ${i + 1}, the other two numbers are ${others.join(' and ')}, so the missing number is ${sum} − ${others[0]} − ${others[1]} = ${ans}.` });
    },
    () => {
      // Centre number from the four outer numbers; only one rule in RULES may fit all three examples.
      for (let tries = 0; tries < 40; tries++) {
        const ri = int(r, 0, RULES.length - 1);
        const [desc, f] = RULES[ri];
        const figs = Array.from({ length: 4 }, () => [int(r, 1, 9), int(r, 1, 9), int(r, 1, 9), int(r, 1, 9)]);
        const vals = figs.map((x) => f(...x));
        if (vals.some((v) => !Number.isInteger(v) || v < 0 || v > 200)) continue;
        const rivals = RULES.filter((_, k) => k !== ri && figs.slice(0, 3).every((x, n) => RULES[k][1](...x) === vals[n]));
        if (rivals.length) continue;
        const ans = vals[3];
        if (vals.slice(0, 3).includes(ans)) continue; // an answer equal to an example's centre looks like a trick
        const alt = [...new Set(RULES.map(([, g]) => g(...figs[3])).filter((v) => Number.isInteger(v) && v >= 0 && v !== ans))];
        const wrong = [...alt, ans + 1, ans + 2, ans - 1, ans + 4].filter((v) => v >= 0 && v !== ans).map(String);
        return mcq(r, {
          q: `In each figure, the centre number is worked out from the four numbers around it by the same rule.\n${fig(1, figs[0], vals[0])}\n${fig(2, figs[1], vals[1])}\n${fig(3, figs[2], vals[2])}\n${fig(4, figs[3], '?')}\nWhat is the missing centre number?`,
          correct: String(ans),
          wrong,
          ex: `The rule is: centre = ${desc}. Check figure 1: ${vals[0]}. For figure 4 (top ${figs[3][0]}, right ${figs[3][1]}, bottom ${figs[3][2]}, left ${figs[3][3]}), the centre is ${ans}.`,
        });
      }
      throw new Error('no centre puzzle');
    },
    () => {
      // Number pyramid: each block is the sum of the two blocks below it.
      const base = Array.from({ length: 4 }, () => int(r, 1, 15));
      const row2 = [base[0] + base[1], base[1] + base[2], base[2] + base[3]];
      const row3 = [row2[0] + row2[1], row2[1] + row2[2]];
      const top = row3[0] + row3[1];
      if (r() < 0.5) {
        return mcq(r, { q: `In a number pyramid, each block is the sum of the two blocks directly below it. The bottom row is ${base.join(', ')}. What number is at the top?`, correct: String(top), wrong: [String(top + 2), String(top - 3), String(base.reduce((x, y) => x + y, 0) * 2), String(top + 5)], ex: `Second row: ${row2.join(', ')}. Third row: ${row3.join(', ')}. Top: ${row3[0]} + ${row3[1]} = ${top}. (Shortcut: top = a + 3b + 3c + d = ${base[0]} + 3×${base[1]} + 3×${base[2]} + ${base[3]} = ${top}.)` });
      }
      const k = int(r, 1, 2); // hide one of the two middle bottom numbers
      const shown = base.map((v, i) => (i === k ? '?' : v));
      const known = base[0] + base[3] + 3 * base[3 - k];
      return mcq(r, { q: `In a number pyramid, each block is the sum of the two blocks directly below it. The top block is ${top} and the bottom row is ${shown.join(', ')}. Find the missing number.`, correct: String(base[k]), wrong: [String(base[k] + 1), String(base[k] + 3), String(Math.max(0, base[k] - 2)), String(base[k] * 2)], ex: `Top = a + 3b + 3c + d (each middle bottom number is counted three times). So ${top} = ${known} + 3 × ?, which gives ? = (${top} − ${known}) ÷ 3 = ${base[k]}.` });
    },
  ])();
