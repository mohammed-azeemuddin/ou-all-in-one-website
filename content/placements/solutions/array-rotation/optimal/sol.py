import sys

data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
k = int(data[1 + n]) % n    # N shifts bring the array back, so only K mod N matter

# Each element at index i lands at index (i + k) mod n.
result = [None] * n
for i in range(n):
    result[(i + k) % n] = a[i]
print(*result)
