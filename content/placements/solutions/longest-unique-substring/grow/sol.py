s = input().strip()
n = len(s)
best = 0

for i in range(n):
    seen = set()
    # Grow the substring from i until the next character is a repeat.
    for j in range(i, n):
        if s[j] in seen:
            break
        seen.add(s[j])
    best = max(best, len(seen))

print(best)
