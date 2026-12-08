const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, G, s] = input.slice(0, 3).map(Number);
const slope = [], length = [];
for (let i = 0; i < n; i++) {
  slope.push(Number(input[3 + 2 * i]));
  length.push(Number(input[4 + 2 * i]));
}

// dp[i][h] = cheapest cost of segments 0..i, riding segment i in gear h
const dp = Array.from({ length: n }, () => new Array(G + 1).fill(0));
for (let h = 1; h <= G; h++) dp[0][h] = Math.abs(slope[0] - h) * length[0];   // no gear change before it
for (let i = 1; i < n; i++)
  for (let h = 1; h <= G; h++) {
    let best = Infinity;
    for (let g = 1; g <= G; g++)                 // try every gear for the segment before
      best = Math.min(best, dp[i - 1][g] + s * Math.abs(g - h));
    dp[i][h] = Math.abs(slope[i] - h) * length[i] + best;
  }
let best = Infinity;
for (let h = 1; h <= G; h++) best = Math.min(best, dp[n - 1][h]);
console.log(best);
