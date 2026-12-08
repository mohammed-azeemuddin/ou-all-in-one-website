n = int(input())
a = list(map(int, input().split()))
out = []
for i in range(n):
    repeat = False
    for j in range(i):                # is the same value somewhere before?
        if a[j] == a[i]:
            repeat = True
            break
    if not repeat:
        out.append(a[i])              # first time we see it
print(*out)
