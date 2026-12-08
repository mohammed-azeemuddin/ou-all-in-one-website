const n = Number(require('fs').readFileSync(0, 'utf8').trim());
for (let i = 1; i <= n; i++)                  // row i
  for (let j = 1; j <= i; j++)                // numbers 1 to i
    process.stdout.write(j + (j < i ? ' ' : '\n'));
