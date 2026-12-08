const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, k] = data;
const price = data.slice(2, 2 + n);

const buy = new Array(k + 1).fill(-Infinity);  // buy[j]: most money while holding a share in the j-th trade
const sell = new Array(k + 1).fill(0);         // sell[j]: most money after finishing j trades

for (const x of price) {
  for (let j = 1; j <= k; j++) {
    buy[j] = Math.max(buy[j], sell[j - 1] - x);   // keep holding, or buy today
    sell[j] = Math.max(sell[j], buy[j] + x);      // keep the old result, or sell today
  }
}
console.log(sell[k]);
