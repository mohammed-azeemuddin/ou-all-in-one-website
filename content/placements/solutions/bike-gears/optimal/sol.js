const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, G, s] = input.slice(0, 3).map(Number);
const slope = [], length = [];
for (let i = 0; i < n; i++) {
  slope.push(Number(input[3 + 2 * i]));
  length.push(Number(input[4 + 2 * i]));
}

// dp[h] = cheapest cost of the segments so far, finishing the last one in gear h
let dp = new Array(G + 1).fill(0);
for (let h = 1; h <= G; h++) dp[h] = Math.abs(slope[0] - h) * length[0];
for (let i = 1; i < n; i++) {
  const start = dp.slice();          // start[h] = cheapest way to begin segment i in gear h
  let carry = start[1];              // sweep up: the best start so far, carried one gear higher
  for (let h = 2; h <= G; h++) {
    carry += s;
    if (start[h] < carry) carry = start[h];
    else start[h] = carry;
  }
  carry = start[G];                  // sweep down: the same, carried one gear lower
  for (let h = G - 1; h >= 1; h--) {
    carry += s;
    if (start[h] < carry) carry = start[h];
    else start[h] = carry;
  }
  for (let h = 1; h <= G; h++) dp[h] = start[h] + Math.abs(slope[i] - h) * length[i];
}
let best = Infinity;                 // costs stay below 1e12, safe in a JS number
for (let h = 1; h <= G; h++) best = Math.min(best, dp[h]);
console.log(best);
