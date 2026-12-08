import sys

data = sys.stdin.read().split()
n = int(data[0])

def minutes(t):
    # "HH:MM" -> minutes since midnight
    return int(t[:2]) * 60 + int(t[3:])

# change[t]: how the number of trains present changes at minute t.
change = [0] * 1441
for i in range(n):
    a, d = minutes(data[1 + 2 * i]), minutes(data[2 + 2 * i])
    change[a] += 1        # arrives at minute a
    change[d + 1] -= 1    # gone from the minute after it leaves

present = best = 0
for t in range(1440):
    present += change[t]
    best = max(best, present)
print(best)
