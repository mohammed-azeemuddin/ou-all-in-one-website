import sys

data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
# Store the whole grid as a list of rows.
grid = [list(map(int, data[2 + i * c:2 + (i + 1) * c])) for i in range(r)]

best, answer = 0, -1            # -1 stays if the grid has no 1s
for i in range(r):
    ones = sum(grid[i])
    if ones > best:             # strictly more, so ties keep the smaller row
        best, answer = ones, i + 1
print(answer)
