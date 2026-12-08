const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const seen = new Set();
const out = [];
for (let i = 1; i <= n; i++) {
  const x = input[i];
  if (!seen.has(x)) {                  // first time we see it
    seen.add(x);
    out.push(x);
  }
}
console.log(out.join(' '));
