const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0], c = data[1];

// cnt[r] = how many stalls have price % 5 == r (r = 1..4).
const cnt = [0, 0, 0, 0, 0];
for (let i = 2; i < 2 + n; i++) cnt[data[i] % 5]++;

let short = -c;                                     // coins missing if every stall is paid exactly
for (let r = 1; r <= 4; r++) short += r * cnt[r];
let k = Math.max(0, Math.ceil(short / 5));          // stalls that must be paid with notes only

// Take stalls with remainder 4 first (1 coin back), then 3, 2, 1.
let change = 0;
for (let r = 4; r >= 1; r--) {
  const take = Math.min(k, cnt[r]);
  change += take * (5 - r);
  k -= take;
}
console.log(change);
