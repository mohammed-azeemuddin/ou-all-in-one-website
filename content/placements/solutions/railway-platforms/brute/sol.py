import sys

data = sys.stdin.read().split()
n = int(data[0])

def minutes(t):
    # "HH:MM" -> minutes since midnight
    return int(t[:2]) * 60 + int(t[3:])

arr = [minutes(data[1 + 2 * i]) for i in range(n)]
dep = [minutes(data[2 + 2 * i]) for i in range(n)]

# The busiest moment is some train's arrival: count the trains present then.
best = 0
for i in range(n):
    present = 0
    for j in range(n):
        if arr[j] <= arr[i] <= dep[j]:
            present += 1
    best = max(best, present)
print(best)
