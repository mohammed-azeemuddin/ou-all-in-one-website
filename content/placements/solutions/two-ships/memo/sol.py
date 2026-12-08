import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
w = data[1:1 + n]
ca, cb, d = data[1 + n], data[2 + n], data[3 + n]
MOD = 10**9 + 7

pre = [0] * (n + 1)          # pre[i] = weight of containers 0..i-1
for i in range(n):
    pre[i + 1] = pre[i] + w[i]
tot = pre[n]

# memo[i][a] = answer of go(i, a), or -1 if not worked out yet.
memo = [[-1] * (min(ca, tot) + 1) for _ in range(n + 1)]   # a never passes CA or tot

def go(i, a):
    # Containers 0..i-1 are loaded: ship A has a, ship B has the rest.
    b = pre[i] - a
    if a > ca or b > cb:     # loads only grow, so this can never be fixed
        return 0
    if i == n:
        return 1 if abs(a - b) < d else 0
    if memo[i][a] == -1:
        # Container i goes on ship A, or on ship B.
        memo[i][a] = (go(i + 1, a + w[i]) + go(i + 1, a)) % MOD
    return memo[i][a]

print(go(0, 0))
