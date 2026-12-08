const s = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/)[0];

// How many times each letter appears.
const count = new Array(26).fill(0);
for (const ch of s) count[ch.charCodeAt(0) - 97]++;

// Try every number of pieces k from the largest down; k must divide every count.
for (let k = s.length; k >= 1; k--) {
  if (count.every(c => c % k === 0)) {
    console.log(k);
    break;
  }
}
