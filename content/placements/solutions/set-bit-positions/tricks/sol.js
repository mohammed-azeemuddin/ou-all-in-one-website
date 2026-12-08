// 10^18 is bigger than 2^53, so use BigInt to keep every bit exact.
const n = BigInt(require('fs').readFileSync(0, 'utf8').trim());

const low = (n & -n).toString(2).length - 1;   // n & -n keeps only the lowest 1 bit
const high = n.toString(2).length - 1;         // the highest 1 is the last bit of n

let count = 0;
for (let x = n; x > 0n; x &= x - 1n) count++;  // each step clears the lowest 1 bit
console.log(`${count}#${low}#${high}`);
