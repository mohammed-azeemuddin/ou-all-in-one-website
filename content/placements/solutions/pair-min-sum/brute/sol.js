const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const used = new Array(n).fill(false);

// best sum of minimums for the numbers that have no partner yet
function best() {
  let i = 0;
  while (i < n && used[i]) i++;
  if (i === n) return 0;                 // everyone is paired
  used[i] = true;
  let result = -Infinity;
  for (let j = i + 1; j < n; j++) {      // try every free partner for number i
    if (used[j]) continue;
    used[j] = true;
    result = Math.max(result, Math.min(a[i], a[j]) + best());
    used[j] = false;
  }
  used[i] = false;
  return result;
}

console.log(best());
