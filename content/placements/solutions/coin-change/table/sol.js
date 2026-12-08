const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const coins = input.slice(1, 1 + n);
const amount = input[1 + n];

const INF = 1e9;                                   // means "cannot be made"
const dp = new Array(amount + 1).fill(INF);        // dp[x] = fewest coins that make exactly x
dp[0] = 0;
for (let x = 1; x <= amount; x++)
  for (const v of coins)
    if (v <= x && dp[x - v] + 1 < dp[x])
      dp[x] = dp[x - v] + 1;                       // make x - v, then add one coin v
console.log(dp[amount] < INF ? dp[amount] : -1);
