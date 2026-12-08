const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const w = input.slice(1, 1 + n);
const memo = new Map();

// cheapest way to fold this strip of stacked weights down to one square
function best(strip) {
  if (strip.length === 1) return 0;
  const key = strip.join(',');
  if (memo.has(key)) return memo.get(key);
  let answer = Infinity;
  for (let k = 1; k < strip.length; k++) {      // fold between square k - 1 and square k
    const left = strip.slice(0, k), right = strip.slice(k);
    let cost = 0, rest;
    if (left.length <= right.length) {          // lift the left side onto the right
      for (const x of left) cost += x;
      for (let d = 0; d < left.length; d++) right[d] += left[left.length - 1 - d];
      rest = right;
    } else {                                    // lift the right side onto the left
      for (const x of right) cost += x;
      for (let d = 0; d < right.length; d++) left[left.length - 1 - d] += right[d];
      rest = left;
    }
    answer = Math.min(answer, cost + best(rest));
  }
  memo.set(key, answer);
  return answer;
}

console.log(best(w));
