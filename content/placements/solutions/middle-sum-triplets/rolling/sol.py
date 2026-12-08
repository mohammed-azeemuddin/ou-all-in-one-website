import sys

tokens = sys.stdin.read().split()
n = int(tokens[0])

first = middle = third = 0
count = 0
for i in range(n):
    # slide the window: drop the oldest number, take the new one
    first, middle, third = middle, third, int(tokens[1 + i])
    if i >= 2 and first + third == middle:
        count += 1
print(count)
