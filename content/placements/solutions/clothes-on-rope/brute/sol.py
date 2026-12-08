import sys

data = sys.stdin.read().split()
n, L = int(data[0]), int(data[1])
width = list(map(int, data[2:2 + n]))

# take[i] = 1 means cloth i is hung. Counting take up in binary lists every group of clothes.
take = [0] * n
best = 0
while True:
    total = 0
    count = 0
    for i in range(n):
        if take[i]:
            total += width[i]
            count += 1
    if count > best and total + count + 1 <= L:   # widths plus count + 1 clips
        best = count
    i = 0                                          # move on to the next group
    while i < n and take[i] == 1:
        take[i] = 0
        i += 1
    if i == n:
        break                                      # tried every group
    take[i] = 1
print(best)
