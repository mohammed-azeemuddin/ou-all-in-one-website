const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, k, L] = input.slice(0, 3).map(Number);
const lengths = input.slice(3, 3 + n).map(Number);

const exact = [];                    // m pieces for m - 1 cuts if finished
let pool = 0;                        // cuts that give exactly one piece each
for (const x of lengths) {
  if (x % L === 0) exact.push(x / L);
  else pool += Math.floor(x / L);
}
const e = exact.length;

// Try every choice of which exact strips to finish, counting in binary: 0 0 0, 0 0 1, 0 1 0, ...
const chosen = new Array(e).fill(0);
let best = 0;
while (true) {
  let cost = 0, total = 0, extra = pool;
  for (let i = 0; i < e; i++) {
    if (chosen[i]) { cost += exact[i] - 1; total += exact[i]; }
    else extra += exact[i] - 1;
  }
  if (cost <= k) best = Math.max(best, total + Math.min(k - cost, extra));
  let i = e - 1;
  while (i >= 0 && chosen[i] === 1) chosen[i--] = 0;
  if (i < 0) break;                  // tried every choice
  chosen[i] = 1;
}
console.log(best);
