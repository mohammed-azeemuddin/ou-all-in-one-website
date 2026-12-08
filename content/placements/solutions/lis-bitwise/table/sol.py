import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

# best[i] = longest valid subsequence that ends at a[i]
best = [1] * n
for i in range(n):
    y = a[i]
    for j in range(i):
        x = a[j]
        if x < y and (x & y) * 2 < (x | y) and best[j] + 1 > best[i]:
            best[i] = best[j] + 1
print(max(best))
