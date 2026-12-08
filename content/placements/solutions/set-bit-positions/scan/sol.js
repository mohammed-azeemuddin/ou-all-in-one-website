// 10^18 is bigger than 2^53, so use BigInt to keep every bit exact.
let n = BigInt(require('fs').readFileSync(0, 'utf8').trim());

let count = 0, low = -1, high = -1;
for (let pos = 0; n > 0n; pos++) {
  if (n % 2n === 1n) {             // the bit at this position is 1
    count++;
    if (low === -1) low = pos;     // the first 1 from the right
    high = pos;                    // the latest 1 seen so far
  }
  n /= 2n;                         // move to the next bit
}
console.log(`${count}#${low}#${high}`);
