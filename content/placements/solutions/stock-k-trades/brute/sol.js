const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, k] = data;
const price = data.slice(2, 2 + n);

// Most extra money from day i on, with j trades left (a trade is counted when we buy).
function best(i, j, holding) {
  if (i === n || (j === 0 && !holding)) return 0;
  const wait = best(i + 1, j, holding);
  const act = holding
    ? price[i] + best(i + 1, j, false)       // sell today
    : -price[i] + best(i + 1, j - 1, true);  // buy today
  return Math.max(wait, act);
}

console.log(best(0, k, false));
