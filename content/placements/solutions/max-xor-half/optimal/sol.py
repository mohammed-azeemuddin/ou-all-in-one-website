import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

# Every XOR of numbers below 2^b is also below 2^b, so size the table to the largest number.
size = 1
while size <= max(a):
    size *= 2

INF = n + 1
fewest = [INF] * size      # fewest[v] = fewest numbers whose XOR is v
fewest[0] = 0              # choosing nothing gives 0
for x in a:
    # 0/1 knapsack: build the new row from the old one so x is used at most once.
    old = fewest
    fewest = old[:]
    for v in range(size):
        c = old[v] + 1
        if c < fewest[v ^ x]:
            fewest[v ^ x] = c

half = n // 2
print(max(v for v in range(size) if fewest[v] <= half))
