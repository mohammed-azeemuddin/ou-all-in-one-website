import sys
data = sys.stdin.read().split()
n = int(data[0])
skill = list(map(int, data[1:1 + n]))
credit = list(map(int, data[1 + n:1 + 2 * n]))
players = sorted(zip(skill, credit))      # weakest first

used = 0        # credits that are really spent from what players already own
wins = 0        # wins handed out so far to the weaker players
for i, (s, c) in enumerate(players):
    if i < n - 1:
        loss_use = min(c, 1)              # this player loses exactly one match: 1 credit
        spare = max(c - 1, 0)             # credits left for winning matches
    else:
        loss_use = 0                      # the strongest never loses
        spare = c
    # player i can only beat weaker players, and the i weaker ones can give
    # only i - 1 wins among themselves, so i - wins wins are still open
    w = min(spare, i - wins)
    wins += w
    used += loss_use + w
print(2 * (n - 1) - used)                 # every match uses 2 credits in total
