const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]);
const height = [], colour = [];
let pos = 1;
for (let r = 0; r < n; r++) { height.push([]); for (let c = 0; c < n; c++) height[r].push(Number(input[pos++])); }
for (let r = 0; r < n; r++) { colour.push([]); for (let c = 0; c < n; c++) colour[r].push(Number(input[pos++])); }

// dist[r][c] = fewest jumps to reach stone (r, c), -1 if not reached yet
const dist = [];
for (let r = 0; r < n; r++) dist.push(new Array(n).fill(-1));
const q = [];
let head = 0;
for (let c = 0; c < n; c++) {          // every top-row stone is a start
  dist[0][c] = 0;
  q.push([0, c]);
}
const dr = [1, -1, 0, 0], dc = [0, 0, 1, -1];
while (head < q.length) {
  const [r, c] = q[head++];
  for (let d = 0; d < 4; d++) {
    const nr = r + dr[d], nc = c + dc[d];
    if (nr < 0 || nr >= n || nc < 0 || nc >= n || dist[nr][nc] !== -1) continue;
    // jump only onto a strictly lower stone of a different colour
    if (height[nr][nc] < height[r][c] && colour[nr][nc] !== colour[r][c]) {
      dist[nr][nc] = dist[r][c] + 1;
      q.push([nr, nc]);
    }
  }
}

let best = -1;
for (let c = 0; c < n; c++)
  if (dist[n - 1][c] !== -1 && (best === -1 || dist[n - 1][c] < best)) best = dist[n - 1][c];
console.log(best);
