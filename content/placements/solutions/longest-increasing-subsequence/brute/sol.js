const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

// longest increasing subsequence from position i on; lastIdx = index of the last number taken (-1 = none)
function best(i, lastIdx) {
  if (i === n) return 0;
  let result = best(i + 1, lastIdx);                          // skip a[i]
  if (lastIdx === -1 || a[i] > a[lastIdx])
    result = Math.max(result, 1 + best(i + 1, i));            // take a[i]
  return result;
}

console.log(best(0, -1));
