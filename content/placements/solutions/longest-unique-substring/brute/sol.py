s = input().strip()
n = len(s)
best = 0

# Try every substring s[i..j]; it has no repeats when its set is as long as the substring.
for i in range(n):
    for j in range(i, n):
        if len(set(s[i:j + 1])) == j - i + 1:
            best = max(best, j - i + 1)

print(best)
