const n = Number(require('fs').readFileSync(0, 'utf8').trim());
const memo = new Array(n + 1).fill(0n);   // memo[i] = F(i), 0 while unknown (BigInt: answers go past 2^53)

function fib(i) {
  if (i <= 2) return 1n;
  if (memo[i] === 0n) memo[i] = fib(i - 1) + fib(i - 2);   // work it out only once
  return memo[i];
}

let total = 0n;
for (let i = 1; i <= n; i++) total += fib(i);
console.log(fib(n).toString() + ' ' + total.toString());
