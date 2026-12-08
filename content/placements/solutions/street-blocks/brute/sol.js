const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, k, r] = input.map(Number);

function blocksOk(colours) {
  // Split the street into blocks and check the count and the sizes.
  const sizes = [];
  for (let i = 0; i < n; i++) {
    if (i > 0 && colours[i] === colours[i - 1]) sizes[sizes.length - 1]++;
    else sizes.push(1);
  }
  return sizes.length === r && Math.min(...sizes) >= 2;
}

// Count up like an odometer: 1 1 1, 1 1 2, ... lists every colouring in lexicographic order.
const colours = new Array(n).fill(1);
let answer = '-1';
while (true) {
  if (blocksOk(colours)) { answer = colours.join(' '); break; }
  let i = n - 1;
  while (i >= 0 && colours[i] === k) colours[i--] = 1;
  if (i < 0) break;                 // tried every colouring
  colours[i]++;
}
console.log(answer);
