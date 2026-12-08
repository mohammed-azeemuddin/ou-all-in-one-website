const n = Number(require('fs').readFileSync(0, 'utf8').trim());

// straight from the definition (BigInt: the answers go past 2^53)
function fib(n) {
  if (n <= 2) return 1n;
  return fib(n - 1) + fib(n - 2);
}

let total = 0n;
for (let i = 1; i <= n; i++) total += fib(i);
console.log(fib(n).toString() + ' ' + total.toString());
