import sys
from bisect import bisect_right

data = list(map(int, sys.stdin.read().split()))
n, L = data[0], data[1]
s = data[2:2 + n]
w = data[2 + n:2 + 2 * n]

# Sort photos by width, narrowest first.
photos = sorted(zip(w, s))
widths = [p[0] for p in photos]

best = -1
pre = []          # pre[j] = best score among photos 0..j
for j, (wj, sj) in enumerate(photos):
    # Partners are earlier photos with width at most L - wj.
    k = min(j, bisect_right(widths, L - wj))
    if k > 0:
        best = max(best, pre[k - 1] + sj)
    pre.append(max(pre[-1], sj) if pre else sj)
print(best)
