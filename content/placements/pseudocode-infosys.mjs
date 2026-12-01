/**
 * Harder pseudocode in the style of the Infosys Pseudocode section (5 questions in 10 minutes; PrepInsta
 * lists "basics of C, C++ and data structures" and marks the C-style questions hard): recursion,
 * bitwise operators, nested loops with conditions, arrays changed in place, call by value.
 * Every answer is computed by running the same logic in JavaScript, and the wrong options are the
 * usual slips (off by one, forgetting a step, reading the condition the other way).
 */
import { int, mcq, pick, shuffle } from './lib.mjs';

const Q = 'What will be the output of the following pseudocode?';
/** Numeric MCQ whose wrong options are the given slips (falling back to nearby numbers). */
function num(r, { ans, code, ex, slips = [] }) {
  const wrong = [...new Set(slips.map(String))].filter((v) => v !== String(ans));
  for (let k = 1; wrong.length < 3; k++) for (const v of [ans + k, ans - k]) if (!wrong.includes(String(v)) && v !== ans && wrong.length < 3) wrong.push(String(v));
  return mcq(r, { q: Q, code, lang: 'pseudo', correct: String(ans), wrong: shuffle(r, wrong).slice(0, 3), ex });
}

export const infosysPseudocode = (r) =>
  pick(r, [
    // two-branch recursion
    () => {
      const a = int(r, 1, 2), b = a + int(r, 1, 2), n = int(r, 5, 8), base = int(r, 1, 2);
      const memo = new Map();
      const f = (x) => (x <= 0 ? base : memo.get(x) ?? (memo.set(x, f(x - a) + f(x - b)), memo.get(x)));
      const ans = f(n);
      return num(r, { ans, code: `Integer fun(Integer n)\n    if (n <= 0)\n        return ${base}\n    end if\n    return fun(n - ${a}) + fun(n - ${b})\nend function\nPrint fun(${n})`, ex: `Work upwards from the base case (fun(x) = ${base} for x ≤ 0): ${Array.from({ length: n }, (_, i) => `fun(${i + 1}) = ${f(i + 1)}`).join(', ')}.`, slips: [f(n - 1), f(n + 1), ans + base] });
    },
    // nested loops with a modulus condition
    () => {
      const n = int(r, 4, 6), k = int(r, 3, 4);
      let c = 0;
      for (let i = 1; i <= n; i++) for (let j = i; j <= n; j++) if ((i + j) % k === 0) c += i;
      let c2 = 0;
      for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) if ((i + j) % k === 0) c2 += i;
      return num(r, { ans: c, code: `Integer c = 0\nfor (each i from 1 to ${n})\n    for (each j from i to ${n})\n        if ((i + j) mod ${k} == 0)\n            c = c + i\n        end if\n    end for\nend for\nPrint c`, ex: `The inner loop starts at j = i. Add i for every pair (i, j) with i ≤ j whose sum is a multiple of ${k}: total ${c}.`, slips: [c2, c - 1, c + 1] });
    },
    // XOR swap followed by shifts
    () => {
      const a = int(r, 5, 30), b = int(r, 2, 12), s = int(r, 1, 2);
      // after the swap, x = b and y = a
      const ans = (b << s) + (a >> 1);
      return num(r, { ans, code: `Integer x = ${a}, y = ${b}\nx = x ^ y\ny = x ^ y\nx = x ^ y\nPrint (x << ${s}) + (y >> 1)`, ex: `The three XORs swap the values, so x = ${b} and y = ${a}. ${b} << ${s} = ${b << s} (multiply by ${2 ** s}) and ${a} >> 1 = ${a >> 1} (halve, dropping the remainder). Sum ${ans}.`, slips: [(a << s) + (b >> 1), (b << s) + Math.ceil(a / 2) + 1, b * s + (a >> 1)] });
    },
    // bitwise mix
    () => {
      const a = int(r, 6, 15), b = int(r, 3, 12), c = int(r, 1, 7);
      const ans = ((a ^ b) & c) + (a | c);
      return num(r, { ans, code: `Integer a = ${a}, b = ${b}, c = ${c}\nPrint ((a ^ b) & c) + (a | c)`, ex: `In binary: a ^ b = ${a ^ b}, (a ^ b) & c = ${(a ^ b) & c}, a | c = ${a | c}. Sum ${ans}.`, slips: [((a | b) & c) + (a | c), ((a ^ b) | c) + (a & c), (a ^ b) + (a | c)] });
    },
    // prefix sums in place
    () => {
      const arr = Array.from({ length: 6 }, () => int(r, 1, 9));
      const k = int(r, 3, 5);
      const p = [...arr];
      for (let i = 1; i < 6; i++) p[i] = p[i] + p[i - 1];
      const ans = p[k] - p[k - 2];
      return num(r, { ans, code: `Integer arr[6] = {${arr.join(', ')}}\nfor (each i from 1 to 5)\n    arr[i] = arr[i] + arr[i - 1]\nend for\nPrint arr[${k}] - arr[${k - 2}]`, ex: `After the loop each arr[i] holds the sum of the first i + 1 values: ${p.join(', ')}. arr[${k}] − arr[${k - 2}] = ${arr[k - 1]} + ${arr[k]} = ${ans}.`, slips: [arr[k] - arr[k - 2], p[k] - p[k - 1], p[k + 1 > 5 ? 5 : k + 1] - p[k - 1]] });
    },
    // call by value
    () => {
      const x0 = int(r, 2, 9), add = int(r, 3, 12), mul = int(r, 2, 3);
      const ret = (x0 + add) * mul;
      const ans = x0 + ret;
      return num(r, { ans, code: `Integer fun(Integer x)\n    x = x + ${add}\n    return x * ${mul}\nend function\nInteger a = ${x0}\nInteger b = fun(a)\nPrint a + b`, ex: `fun gets a copy of a, so a stays ${x0}. fun returns (${x0} + ${add}) × ${mul} = ${ret}. ${x0} + ${ret} = ${ans}.`, slips: [x0 + add + ret, 2 * ret, ret] });
    },
    // reverse a number, then a modulus
    () => {
      let n = int(r, 1203, 9870);
      if (n % 10 === 0) n += int(r, 1, 9);
      const rev = Number(String(n).split('').reverse().join(''));
      const m = int(r, 7, 13);
      const ans = (rev - n) % m < 0 ? ((rev - n) % m) + m : (rev - n) % m;
      return num(r, { ans: rev % m, code: `Integer n = ${n}, rev = 0\nwhile (n > 0)\n    rev = rev * 10 + (n mod 10)\n    n = n / 10   // integer division\nend while\nPrint rev mod ${m}`, ex: `The loop reverses the digits: rev = ${rev}. ${rev} mod ${m} = ${rev % m}.`, slips: [n % m, ans, (rev % m) + 1] });
    },
    // recursion that prints binary digits
    () => {
      const n = int(r, 9, 45);
      const bin = n.toString(2);
      const wrong = [bin.split('').reverse().join(''), (n + 1).toString(2), (n - 1).toString(2), (n * 2).toString(2)].filter((w) => w !== bin);
      return mcq(r, { q: Q, code: `fun(Integer n)\n    if (n > 0)\n        fun(n / 2)    // integer division\n        Print n mod 2   // no space after it\n    end if\nend function\nfun(${n})`, lang: 'pseudo', correct: bin, wrong: [...new Set(wrong)].slice(0, 3), ex: `fun calls itself first and prints afterwards, so the remainders come out from the last division to the first: ${n} in binary is ${bin}.` });
    },
    // continue and break
    () => {
      const n = int(r, 15, 25), a = int(r, 3, 4), b = int(r, 9, 14);
      let s = 0;
      for (let i = 1; i <= n; i++) { if (i % a === 0) continue; if (i > b) break; s += i; }
      let s2 = 0;
      for (let i = 1; i <= n; i++) { if (i > b) break; if (i % a === 0) continue; s2 += i; }
      let s3 = 0;
      for (let i = 1; i <= b; i++) s3 += i;
      return num(r, { ans: s, code: `Integer s = 0\nfor (each i from 1 to ${n})\n    if (i mod ${a} == 0)\n        continue\n    end if\n    if (i > ${b})\n        break\n    end if\n    s = s + i\nend for\nPrint s`, ex: `Add 1 to ${b}, skipping multiples of ${a}; the loop breaks at the first i above ${b} that is not a multiple of ${a}. Total ${s}.`, slips: [s3, s + b + 1, s2 === s ? s - 1 : s2] });
    },
    // recursive sum over an array with a condition
    () => {
      const arr = Array.from({ length: 6 }, () => int(r, 1, 15));
      const n = int(r, 4, 6);
      const f = (k) => (k === 0 ? 0 : (arr[k - 1] % 2 === 1 ? arr[k - 1] : 0) + f(k - 1));
      const ans = f(n);
      const allOdd = arr.filter((v) => v % 2).reduce((x, y) => x + y, 0);
      const evens = arr.slice(0, n).filter((v) => v % 2 === 0).reduce((x, y) => x + y, 0);
      return num(r, { ans, code: `Integer arr[6] = {${arr.join(', ')}}\nInteger fun(Integer k)\n    if (k == 0)\n        return 0\n    end if\n    if (arr[k - 1] mod 2 == 1)\n        return arr[k - 1] + fun(k - 1)\n    end if\n    return fun(k - 1)\nend function\nPrint fun(${n})`, ex: `fun(${n}) adds the odd values among the first ${n} elements (${arr.slice(0, n).join(', ')}): ${ans}.`, slips: [allOdd, evens, ans + (arr[n] ?? 1)] });
    },
    // compound conditions
    () => {
      const a = int(r, 1, 12), b = int(r, 1, 12), c = int(r, 1, 12);
      let x = 0;
      if ((a > b && b > c) || c > a) x = a + c; else if (a === b || b > c) x = a * 2; else x = b - c + 20;
      let y = 0; // common slip: evaluating || before &&
      if (a > b && (b > c || c > a)) y = a + c; else if (a === b || b > c) y = a * 2; else y = b - c + 20;
      return num(r, { ans: x, code: `Integer a = ${a}, b = ${b}, c = ${c}, x\nif ((a > b && b > c) || c > a)\n    x = a + c\nelse if (a == b || b > c)\n    x = a * 2\nelse\n    x = b - c + 20\nend if\nPrint x`, ex: `a > b && b > c is ${a > b && b > c}; c > a is ${c > a}. ${(a > b && b > c) || c > a ? `The first branch runs: ${a} + ${c} = ${x}.` : a === b || b > c ? `The first test fails; a == b || b > c is true, so x = ${a} × 2 = ${x}.` : `Both tests fail, so x = ${b} − ${c} + 20 = ${x}.`}`, slips: [y, a + c, a * 2, b - c + 20] });
    },
  ])();
