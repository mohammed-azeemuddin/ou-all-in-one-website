n, k = map(int, input().split())
BITS = 21                      # n <= 10^6 < 2^20

# Pascal's triangle: C[a][b] = ways to choose b of a bits.
C = [[0] * (BITS + 1) for _ in range(BITS + 1)]
for a in range(BITS + 1):
    C[a][0] = 1
    for b in range(1, a + 1):
        C[a][b] = C[a - 1][b - 1] + C[a - 1][b]

count = 0
ones = 0                       # 1 bits of n above the current bit
for i in range(BITS - 1, -1, -1):
    if (n >> i) & 1:
        # copy n above bit i, put 0 at bit i, choose the rest of the 1s among the i lower bits
        need = k - ones
        if 0 <= need <= i:
            count += C[i][need]
        ones += 1
print(count)
