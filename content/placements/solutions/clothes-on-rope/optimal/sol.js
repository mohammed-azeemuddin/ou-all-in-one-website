const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]), L = Number(input[1]);
const width = input.slice(2, 2 + n).map(Number).sort((a, b) => a - b);   // narrowest first

let used = 1;                                   // the first clip
let count = 0;
for (const w of width) {
  if (used + w + 1 > L) break;                  // this cloth and its right clip
  used += w + 1;
  count++;
}
console.log(count);
