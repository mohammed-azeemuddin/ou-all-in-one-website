import sys

data = sys.stdin.read().split()
e, n = int(data[0]), int(data[1])
# Most draining exercise first.
a = sorted((int(x) for x in data[2:2 + n]), reverse=True)

count = 0
answer = -1
for x in a:
    # Do each exercise twice before moving to the next one.
    for _ in range(2):
        e -= x
        count += 1
        if e <= 0:
            break
    if e <= 0:
        answer = count
        break
print(answer)
