const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, k] = data;
const price = data.slice(2, 2 + n);

// memo[holding][i * (k + 1) + j] = answer of best(i, j, holding), or undefined if not worked out yet.
const memo = [new Array(n * (k + 1)), new Array(n * (k + 1))];

// Most extra money from day i on, with j trades left (a trade is counted when we buy).
function best(i, j, holding) {
  if (i === n || (j === 0 && !holding)) return 0;
  const key = i * (k + 1) + j;
  if (memo[holding][key] !== undefined) return memo[holding][key];
  const wait = best(i + 1, j, holding);
  const act = holding
    ? price[i] + best(i + 1, j, 0)       // sell today
    : -price[i] + best(i + 1, j - 1, 1); // buy today
  memo[holding][key] = Math.max(wait, act);
  return memo[holding][key];
}

console.log(best(0, k, 0));
