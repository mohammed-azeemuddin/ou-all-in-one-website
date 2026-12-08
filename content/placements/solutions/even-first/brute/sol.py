import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

w = 0                           # a[0 .. w-1] are the even numbers placed so far
for i in range(n):
    if a[i] % 2 == 0:
        x = a[i]
        a[w + 1:i + 1] = a[w:i] # shift the odd block a[w .. i-1] one place right
        a[w] = x                # the even number takes the freed place
        w += 1
print(*a)
