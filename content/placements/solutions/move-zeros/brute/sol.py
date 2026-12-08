import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

end = n - 1                     # everything after end is already finished
for i in range(n - 1, -1, -1):
    if a[i] == 0:
        # Carry this zero right, one swap at a time, until it reaches end.
        for k in range(i, end):
            a[k], a[k + 1] = a[k + 1], a[k]
        end -= 1
print(*a)
