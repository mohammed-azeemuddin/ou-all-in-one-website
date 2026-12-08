import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
jobs = sorted((data[2 + 3 * i], data[1 + 3 * i], data[3 + 3 * i]) for i in range(n))   # (end, start, profit) by end

# best[i] = largest profit using only the first i jobs.
best = [0] * (n + 1)
for i in range(1, n + 1):
    end, start, profit = jobs[i - 1]
    j = i - 1
    while j > 0 and jobs[j - 1][0] > start:   # walk back past jobs that end after this one starts
        j -= 1
    best[i] = max(best[i - 1], profit + best[j])   # skip it, or take it after the first j jobs
print(best[n])
