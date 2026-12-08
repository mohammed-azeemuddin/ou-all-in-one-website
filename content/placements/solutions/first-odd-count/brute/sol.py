import sys

data = sys.stdin.read().split()
n = int(data[0])
colours = data[1:1 + n]

answer = 'All are even'
for c in colours:
    # Scan the whole list to count this colour.
    if colours.count(c) % 2 == 1:
        answer = c              # the first odd colour we meet appeared first
        break
print(answer)
