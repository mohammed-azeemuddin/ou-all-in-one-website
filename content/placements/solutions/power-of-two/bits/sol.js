// N can be up to 10^18, more than a JavaScript number holds exactly, so use BigInt.
const n = BigInt(require('fs').readFileSync(0, 'utf8').trim());

// A power of two has exactly one 1 bit, and n - 1 clears it.
console.log((n & (n - 1n)) === 0n ? 'YES' : 'NO');
