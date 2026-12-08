n = int(input())
a = list(map(int, input().split()))
count = [0, 0, 0]
for x in a:                           # pass 1: count each value
    count[x] += 1
out = []
for v in range(3):                    # pass 2: write them back in order
    out += [v] * count[v]
print(*out)
