// 10^18 is bigger than 2^53, so use BigInt to keep every bit exact.
const n = BigInt(require('fs').readFileSync(0, 'utf8').trim());

const length = BigInt(n.toString(2).length);   // number of bits in n
const mask = (1n << length) - 1n;              // all 1s, as many bits as n has
console.log((n ^ mask).toString());            // XOR with 1 flips each bit
