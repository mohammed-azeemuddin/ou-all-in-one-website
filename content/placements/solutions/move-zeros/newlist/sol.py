import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

result = [x for x in a if x != 0]       # the non-zero numbers, in order
result += [0] * (n - len(result))       # the rest of the places are zeros
print(*result)
