import sys

data = list(map(int, sys.stdin.read().split()))
n, w, g = data[0], data[1], data[2]
h = sorted(data[3:3 + n])

rows = 0
i = 0            # next unused student in sorted order
need = 0         # smallest height allowed in the next row
while True:
    # Skip students too short for the next row.
    while i < n and h[i] < need:
        i += 1
    if i + w > n:                # not enough students left for a full row
        break
    rows += 1
    need = h[i + w - 1] + g      # tallest in this row, plus the gap
    i += w
print(rows)
