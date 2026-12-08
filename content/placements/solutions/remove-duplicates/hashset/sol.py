n = int(input())
a = list(map(int, input().split()))
seen = set()
out = []
for x in a:
    if x not in seen:                 # first time we see it
        seen.add(x)
        out.append(x)
print(*out)
