import sys

r, c = map(int, sys.stdin.readline().split())
best, answer = 0, -1            # -1 stays if the grid has no 1s
for i in range(r):
    ones = sum(map(int, sys.stdin.readline().split()))   # count this row, then forget it
    if ones > best:             # strictly more, so ties keep the smaller row
        best, answer = ones, i + 1
print(answer)
