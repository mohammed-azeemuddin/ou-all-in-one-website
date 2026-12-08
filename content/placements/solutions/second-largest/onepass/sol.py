import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

first = None    # largest value so far
second = None   # largest value strictly smaller than first
for x in a:
    if first is None or x > first:
        second = first          # the old largest drops to second place
        first = x
    elif x < first and (second is None or x > second):
        second = x              # equal to first is skipped: we want distinct values
print(second if second is not None else -1)
