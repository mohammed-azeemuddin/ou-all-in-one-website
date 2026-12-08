b, f, x, y = map(int, input().split())

best = 0
for c in range(min(b // 3, f // 2) + 1):          # c club sandwiches
    p = 0
    while 2 * p + 3 * c <= b and p + 2 * c <= f:   # every number of plain ones that fits
        best = max(best, p * x + c * y)
        p += 1
print(best)
