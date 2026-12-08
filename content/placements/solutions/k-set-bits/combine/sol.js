const [n, k] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const BITS = 21;                       // n <= 10^6 < 2^20

// Pascal's triangle: C[a][b] = ways to choose b of a bits.
const C = Array.from({ length: BITS + 1 }, () => new Array(BITS + 1).fill(0));
for (let a = 0; a <= BITS; a++) {
  C[a][0] = 1;
  for (let b = 1; b <= a; b++) C[a][b] = C[a - 1][b - 1] + C[a - 1][b];
}

let count = 0;
let ones = 0;                          // 1 bits of n above the current bit
for (let i = BITS - 1; i >= 0; i--) {
  if ((n >> i) & 1) {
    // copy n above bit i, put 0 at bit i, choose the rest of the 1s among the i lower bits
    const need = k - ones;
    if (need >= 0 && need <= i) count += C[i][need];
    ones++;
  }
}
console.log(count);
