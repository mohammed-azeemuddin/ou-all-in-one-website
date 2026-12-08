n = int(input())
a, b = 1, 1                           # current term and the next one
total = 0
for _ in range(n):
    total += a
    last = a
    a, b = b, a + b                   # step forward one term
print(last, total)
