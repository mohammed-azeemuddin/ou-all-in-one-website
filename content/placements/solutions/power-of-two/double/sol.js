// N can be up to 10^18, more than a JavaScript number holds exactly, so use BigInt.
const n = BigInt(require('fs').readFileSync(0, 'utf8').trim());

// Double p until it reaches or passes N.
let p = 1n;
while (p < n) p *= 2n;
console.log(p === n ? 'YES' : 'NO');
