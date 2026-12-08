import sys

a, b = sys.stdin.read().split()[:2]
m = len(b)

# prev[j] = length of the longest common piece ending at the previous letter of A and B[j - 1]
prev = [0] * (m + 1)
total = 0
for i in range(1, len(a) + 1):
    cur = [0] * (m + 1)
    for j in range(1, m + 1):
        if a[i - 1] == b[j - 1]:
            cur[j] = prev[j - 1] + 1     # extend the match that ends one letter earlier
            total += cur[j]              # it gives cur[j] equal pairs ending here
    prev = cur
print(total)
