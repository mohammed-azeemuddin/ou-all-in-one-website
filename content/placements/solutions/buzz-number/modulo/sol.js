// 10^18 is bigger than 2^53, so use BigInt to keep every digit exact.
const n = BigInt(require('fs').readFileSync(0, 'utf8').trim());

console.log(n % 10n === 7n || n % 7n === 0n ? 'Buzz' : 'Not Buzz');
