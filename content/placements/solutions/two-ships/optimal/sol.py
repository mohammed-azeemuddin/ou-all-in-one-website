import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
w = data[1:1 + n]
ca, cb, d = data[1 + n], data[2 + n], data[3 + n]
MOD = 10**9 + 7
tot = sum(w)

# ways[a] = number of ways to load the containers seen so far with ship A carrying a.
top = min(ca, tot)
ways = [0] * (top + 1)
ways[0] = 1
for x in w:
    # Go from high to low so each container is used only once.
    for a in range(top, x - 1, -1):
        ways[a] = (ways[a] + ways[a - x]) % MOD   # put x on ship A
    # leaving ways[a] as it was means x goes on ship B

# Ship B carries tot - a. Check B's capacity and the difference.
ans = 0
for a in range(top + 1):
    b = tot - a
    if b <= cb and abs(a - b) < d:
        ans = (ans + ways[a]) % MOD
print(ans)
