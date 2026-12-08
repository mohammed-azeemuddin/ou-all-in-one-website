const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

// Every XOR of numbers below 2^b is also below 2^b, so size the table to the largest number.
let size = 1;
while (size <= Math.max(...a)) size *= 2;

const INF = n + 1;
let fewest = new Array(size).fill(INF);   // fewest[v] = fewest numbers whose XOR is v
fewest[0] = 0;                            // choosing nothing gives 0
for (const x of a) {
  // 0/1 knapsack: build the new row from the old one so x is used at most once.
  const old = fewest.slice();
  for (let v = 0; v < size; v++)
    fewest[v ^ x] = Math.min(fewest[v ^ x], old[v] + 1);
}

let answer = 0;
for (let v = 0; v < size; v++)
  if (fewest[v] <= Math.floor(n / 2)) answer = v;
console.log(answer);
