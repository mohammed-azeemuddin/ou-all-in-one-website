import sys

data = sys.stdin.read().split()
n, L = int(data[0]), int(data[1])
width = sorted(map(int, data[2:2 + n]))    # narrowest first

used = 1                                    # the first clip
count = 0
for w in width:
    if used + w + 1 > L:                    # this cloth and its right clip
        break
    used += w + 1
    count += 1
print(count)
