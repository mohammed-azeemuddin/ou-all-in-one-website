import sys
sys.setrecursionlimit(100000)
data = sys.stdin.read().split()
n = int(data[0])
skill = list(map(int, data[1:1 + n]))
credit = list(map(int, data[1 + n:1 + 2 * n]))
players = sorted(zip(skill, credit))      # weakest first
credits = [c for s, c in players]         # keep only credits; the list stays in skill order

def cheapest(cr):
    # cr = credits of the players still in, weakest first
    if len(cr) == 1:
        return 0
    best = float('inf')
    for i in range(len(cr)):              # try every pair (i, j), i weaker than j
        for j in range(i + 1, len(cr)):
            extra = (cr[i] == 0) + (cr[j] == 0)      # a player with 0 credits buys 1
            nxt = cr[:]
            nxt[i] = max(cr[i] - 1, 0)               # both players spend 1 credit
            nxt[j] = max(cr[j] - 1, 0)
            del nxt[i]                               # the weaker player leaves
            best = min(best, extra + cheapest(nxt))
    return best

print(cheapest(credits))
