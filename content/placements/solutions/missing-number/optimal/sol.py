import sys

data = sys.stdin.read().split()
n = int(data[0])
total = n * (n + 1) // 2        # 1 + 2 + ... + N
have = sum(map(int, data[1:n])) # the sum of the numbers we still have
print(total - have)
