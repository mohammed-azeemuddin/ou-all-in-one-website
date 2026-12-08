const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
let e = data[1];                       // stays below 2^53, so plain numbers are exact
const power = data.slice(2, 2 + n);
const bonus = data.slice(2 + n, 2 + 2 * n);

const fought = new Array(n).fill(false);
let count = 0;
while (true) {
  // find the weakest monster not fought yet
  let weakest = -1;
  for (let i = 0; i < n; i++)
    if (!fought[i] && (weakest === -1 || power[i] < power[weakest])) weakest = i;
  if (weakest === -1 || e < power[weakest]) break;   // none left, or even the weakest is too strong
  fought[weakest] = true;
  e += bonus[weakest];
  count++;
}
console.log(count);
