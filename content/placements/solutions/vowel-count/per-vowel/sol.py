s = input()

total = 0
for v in 'aeiouAEIOU':          # one full scan of the line for each vowel
    for ch in s:
        if ch == v:
            total += 1

print(total)
