import sys
sys.setrecursionlimit(10000)

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]
used = [False] * n

def best():
    # best sum of minimums for the numbers that have no partner yet
    i = 0
    while i < n and used[i]:
        i += 1
    if i == n:
        return 0                     # everyone is paired
    used[i] = True
    result = None
    for j in range(i + 1, n):        # try every free partner for number i
        if not used[j]:
            used[j] = True
            total = min(a[i], a[j]) + best()
            if result is None or total > result:
                result = total
            used[j] = False
    used[i] = False
    return result

print(best())
