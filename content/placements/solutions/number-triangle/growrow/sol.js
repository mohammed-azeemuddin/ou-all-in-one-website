const n = Number(require('fs').readFileSync(0, 'utf8').trim());
const lines = [];
let row = '';
for (let i = 1; i <= n; i++) {
  row = i === 1 ? '1' : row + ' ' + i;        // row i = row i - 1 plus " i"
  lines.push(row);
}
console.log(lines.join('\n'));
