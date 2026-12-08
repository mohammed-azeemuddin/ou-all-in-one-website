import sys
sys.setrecursionlimit(10000)

data = list(map(int, sys.stdin.read().split()))
n = data[0]
jobs = sorted((data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]) for i in range(n))   # (start, end, profit) by start

def best(i):
    # Largest profit using only jobs i, i + 1, ... (sorted by start).
    if i == n:
        return 0
    start, end, profit = jobs[i]
    nxt = i + 1
    while nxt < n and jobs[nxt][0] < end:   # first job that starts at or after this one ends
        nxt += 1
    return max(best(i + 1), profit + best(nxt))   # skip it, or take it

print(best(0))
