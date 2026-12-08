s = input().strip()
n = len(s)

best = 0
for i in range(n):              # every start
    balance = 0                 # (number of 1s) - (number of 0s) in s[i..j]
    for j in range(i, n):       # every end, growing the substring one character at a time
        balance += 1 if s[j] == '1' else -1
        if balance == 0:
            best = max(best, j - i + 1)
print(best)
