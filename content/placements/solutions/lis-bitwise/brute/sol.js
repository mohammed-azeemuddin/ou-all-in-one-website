const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

// x is the last number taken, y is the next one.
function fits(x, y) {
  return x < y && (x & y) * 2 < (x | y);
}

// Longest chain we can still build from position i, when a[last] was taken last (-1 = nothing yet).
function longest(i, last) {
  if (i === n) return 0;
  let best = longest(i + 1, last);                        // skip a[i]
  if (last === -1 || fits(a[last], a[i]))
    best = Math.max(best, 1 + longest(i + 1, i));         // take a[i]
  return best;
}

console.log(longest(0, -1));
