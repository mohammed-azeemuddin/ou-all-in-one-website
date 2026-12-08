const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]), L = Number(input[1]);
const width = input.slice(2, 2 + n).map(Number);

// take[i] = 1 means cloth i is hung. Counting take up in binary lists every group of clothes.
const take = new Array(n).fill(0);
let best = 0;
while (true) {
  let total = 0, count = 0;
  for (let i = 0; i < n; i++) {
    if (take[i]) { total += width[i]; count++; }
  }
  if (count > best && total + count + 1 <= L) best = count;   // widths plus count + 1 clips
  let i = 0;                                                   // move on to the next group
  while (i < n && take[i] === 1) take[i++] = 0;
  if (i === n) break;                                          // tried every group
  take[i] = 1;
}
console.log(best);
