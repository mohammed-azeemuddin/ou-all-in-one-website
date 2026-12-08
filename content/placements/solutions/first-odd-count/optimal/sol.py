import sys

data = sys.stdin.read().split()
n = int(data[0])
colours = data[1:1 + n]

count = {}                      # colour -> how many balloons have it
for c in colours:
    count[c] = count.get(c, 0) + 1

answer = 'All are even'
for c in colours:               # walk in the original order
    if count[c] % 2 == 1:
        answer = c
        break
print(answer)
