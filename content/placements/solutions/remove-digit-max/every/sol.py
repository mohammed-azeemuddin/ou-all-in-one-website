s = input().strip()
d = input().strip()

best = ''
for i in range(len(s)):
    if s[i] == d:
        candidate = s[:i] + s[i + 1:]     # the number without this copy of d
        if candidate > best:              # same length, so text order = number order
            best = candidate
print(best)
