import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
h = data[1:1 + n]

def enough(t):
    # In t days a segment can drop by anything from 0 to 2^t - 1.
    cap = (1 << t) - 1
    cur = h[0]                      # keep the first segment as it is
    for x in h[1:]:
        new = min(x, cur - 1)       # as high as possible, but below the previous one
        if x - new > cap:
            return False
        cur = new
    return True

days = 0
while not enough(days):
    days += 1
print(days)
