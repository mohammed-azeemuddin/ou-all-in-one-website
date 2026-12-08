const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(data[0]);
const colours = data.slice(1, 1 + n);

const count = new Map();        // colour -> how many balloons have it
for (const c of colours) count.set(c, (count.get(c) || 0) + 1);

let answer = 'All are even';
for (const c of colours) {      // walk in the original order
  if (count.get(c) % 2 === 1) {
    answer = c;
    break;
  }
}
console.log(answer);
