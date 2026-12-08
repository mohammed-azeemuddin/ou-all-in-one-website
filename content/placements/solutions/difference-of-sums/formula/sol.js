const [n, m] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const total = m * (m + 1) / 2;                 // 1 + 2 + ... + m
const k = Math.floor(m / n);                   // how many multiples of n are in 1..m
const divisible = n * k * (k + 1) / 2;         // n + 2n + ... + kn
const others = total - divisible;
console.log(Math.abs(divisible - others));
