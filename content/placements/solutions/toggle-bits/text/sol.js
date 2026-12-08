// 10^18 is bigger than 2^53, so use BigInt to keep every bit exact.
const n = BigInt(require('fs').readFileSync(0, 'utf8').trim());

const bits = n.toString(2);                                    // e.g. 10 -> '1010'
const flipped = [...bits].map(c => (c === '1' ? '0' : '1')).join('');
console.log(BigInt('0b' + flipped).toString());                // read it back as binary
