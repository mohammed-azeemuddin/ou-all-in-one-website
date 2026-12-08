const n = Number(require('fs').readFileSync(0, 'utf8').trim());
let a = 1n, b = 1n, total = 0n, last = 0n;   // a = current term, b = the next one (BigInt: past 2^53)
for (let i = 0; i < n; i++) {
  total += a;
  last = a;
  [a, b] = [b, a + b];                       // step forward one term
}
console.log(last.toString() + ' ' + total.toString());
