const [n, k] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const MOD = 1000000007n;                 // products pass 2^53, so multiply with BigInt
const MAXE = 17;                         // 2^17 > 10^5, so no exponent is bigger

// Pascal's triangle mod MOD, big enough for C(e + k - 1, e). Sums stay below 2^53.
const rows = MAXE + k;
const C = Array.from({ length: rows + 1 }, () => new Array(MAXE + 1).fill(0));
for (let a = 0; a <= rows; a++) {
  C[a][0] = 1;
  for (let b = 1; b <= Math.min(a, MAXE); b++) C[a][b] = (C[a - 1][b - 1] + C[a - 1][b]) % 1000000007;
}
// chains[e]: ways for one prime's exponent to climb to e over the array
const chains = [];
for (let e = 0; e <= MAXE; e++) chains.push(BigInt(C[e + k - 1][e]));

// smallest prime factor of every number up to n
const spf = Array.from({ length: n + 1 }, (_, i) => i);
for (let p = 2; p * p <= n; p++)
  if (spf[p] === p)
    for (let q = p * p; q <= n; q += p)
      if (spf[q] === q) spf[q] = p;

let answer = 0n;
for (let m = 1; m <= n; m++) {
  let ways = 1n;
  let x = m;
  while (x > 1) {
    const p = spf[x];
    let e = 0;
    while (x % p === 0) { x /= p; e++; }     // exponent of p in m
    ways = ways * chains[e] % MOD;
  }
  answer = (answer + ways) % MOD;            // chains that end at m
}
console.log(answer.toString());
