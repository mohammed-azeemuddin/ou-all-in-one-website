const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, k, r] = input.map(Number);

// R blocks of 2+ houses need 2R houses; two or more blocks need two colours.
if (2 * r > n || (r > 1 && k < 2)) {
  console.log(-1);
} else {
  const colours = new Array(n - 2 * (r - 1)).fill(1);   // the first block takes every spare house
  for (let b = 1; b < r; b++) {                         // every later block has exactly 2 houses
    const c = b % 2 === 1 ? 2 : 1;
    colours.push(c, c);
  }
  console.log(colours.join(' '));
}
