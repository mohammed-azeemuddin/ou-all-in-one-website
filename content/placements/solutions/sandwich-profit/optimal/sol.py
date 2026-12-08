b, f, x, y = map(int, input().split())

best = 0
for c in range(min(b // 3, f // 2) + 1):     # c club sandwiches
    p = min((b - 3 * c) // 2, f - 2 * c)      # as many plain ones as the rest allows
    best = max(best, p * x + c * y)
print(best)
