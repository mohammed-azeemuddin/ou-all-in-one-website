const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const s = input[0], m = Number(input[1]), g = Number(input[2]);
const n = s.length;
const MOD = 1000000007;

// ways[i] = ways to record j notes so that the last one is note i (j = 1 at first)
let ways = new Array(n).fill(1);
for (let step = 1; step < m; step++) {
  const nxt = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let total = 0;
    for (let p = Math.max(0, i - g - 1); p < i; p++) {   // every allowed previous note
      if (s[p] !== s[i]) total = (total + ways[p]) % MOD;
    }
    nxt[i] = total;
  }
  ways = nxt;
}
let total = 0;
for (const w of ways) total = (total + w) % MOD;
console.log(total);
