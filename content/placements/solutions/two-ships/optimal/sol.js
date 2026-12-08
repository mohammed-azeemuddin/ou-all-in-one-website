const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const w = input.slice(1, 1 + n);
const [ca, cb, d] = input.slice(1 + n, 4 + n);
const MOD = 1000000007;
const tot = w.reduce((s, x) => s + x, 0);

// ways[a] = number of ways to load the containers seen so far with ship A carrying a.
const top = Math.min(ca, tot);
const ways = new Array(top + 1).fill(0);
ways[0] = 1;
for (const x of w) {
  // Go from high to low so each container is used only once.
  for (let a = top; a >= x; a--)
    ways[a] = (ways[a] + ways[a - x]) % MOD;   // put x on ship A (sums stay below 2^53)
  // leaving ways[a] as it was means x goes on ship B
}

// Ship B carries tot - a. Check B's capacity and the difference.
let ans = 0;
for (let a = 0; a <= top; a++) {
  const b = tot - a;
  if (b <= cb && Math.abs(a - b) < d) ans = (ans + ways[a]) % MOD;
}
console.log(ans);
