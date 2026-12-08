import sys

data = list(map(int, sys.stdin.read().split()))
n, w, g = data[0], data[1], data[2]
h = sorted(data[3:3 + n])

# Try every group of students. chosen[] counts up like a binary odometer.
chosen = [False] * n
best = 0
while True:
    group = [h[i] for i in range(n) if chosen[i]]     # already sorted
    m = len(group)
    if m > 0 and m % w == 0:
        # The rows must be the sorted group cut into pieces of w.
        ok = True
        for start in range(w, m, w):
            if group[start] < group[start - 1] + g:   # shortest here vs tallest in front
                ok = False
                break
        if ok:
            best = max(best, m // w)
    # Move to the next group.
    i = n - 1
    while i >= 0 and chosen[i]:
        chosen[i] = False
        i -= 1
    if i < 0:            # tried every group
        break
    chosen[i] = True
print(best)
