const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const s = input[0], m = Number(input[1]), g = Number(input[2]);
const n = s.length;
const MOD = 1000000007;
const c = [];
for (let i = 0; i < n; i++) c.push(s.charCodeAt(i) - 97);

// ways[i] = ways to record j notes so that the last one is note i (j = 1 at first)
let ways = new Array(n).fill(1);
for (let step = 1; step < m; step++) {
  const nxt = new Array(n).fill(0);
  let window = 0;                          // sum of ways[p] for p in the allowed window
  const letter = new Array(26).fill(0);    // the same sum, split by the letter at p
  for (let i = 0; i < n; i++) {
    if (i >= 1) {                          // note i - 1 enters the window
      window = (window + ways[i - 1]) % MOD;
      letter[c[i - 1]] = (letter[c[i - 1]] + ways[i - 1]) % MOD;
    }
    const out = i - g - 2;                 // this note is now too far back
    if (out >= 0) {
      window = (window - ways[out] + MOD) % MOD;
      letter[c[out]] = (letter[c[out]] - ways[out] + MOD) % MOD;
    }
    nxt[i] = (window - letter[c[i]] + MOD) % MOD;   // skip notes with the same letter
  }
  ways = nxt;
}
let total = 0;
for (const w of ways) total = (total + w) % MOD;
console.log(total);
