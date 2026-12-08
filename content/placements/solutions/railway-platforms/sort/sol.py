import sys

data = sys.stdin.read().split()
n = int(data[0])

def minutes(t):
    # "HH:MM" -> minutes since midnight
    return int(t[:2]) * 60 + int(t[3:])

# Event (time, kind): kind 0 = arrival, 1 = departure, so at the same minute arrivals sort first.
events = []
for i in range(n):
    events.append((minutes(data[1 + 2 * i]), 0))
    events.append((minutes(data[2 + 2 * i]), 1))
events.sort()

present = best = 0
for _, kind in events:
    if kind == 0:
        present += 1
        best = max(best, present)
    else:
        present -= 1
print(best)
