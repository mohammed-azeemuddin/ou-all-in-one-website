import sys

data = sys.stdin.read().split()
n, g = int(data[0]), int(data[1])
p = sorted(int(v) for v in data[2:2 + n])

# The i-th smallest lamp goes to x + i*g, so its cost is |b[i] - x|.
b = sorted(p[i] - i * g for i in range(n))

# The sum of distances to x is smallest when x is the middle (median) value.
x = b[n // 2]
print(sum(abs(v - x) for v in b))
