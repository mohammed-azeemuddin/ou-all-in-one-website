const n = BigInt(require('fs').readFileSync(0, 'utf8').trim());

// Odd position: the natural number (n + 1) / 2. Even position: (n / 2) squared.
// The square can reach 2.5 × 10^17, past the safe range of Number, so use BigInt.
if (n % 2n === 1n) console.log(((n + 1n) / 2n).toString());
else console.log(((n / 2n) * (n / 2n)).toString());
