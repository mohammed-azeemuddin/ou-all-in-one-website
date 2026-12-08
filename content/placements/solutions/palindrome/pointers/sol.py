s = input().strip()

i, j = 0, len(s) - 1          # one index at each end
ok = True
while i < j:
    if s[i].lower() != s[j].lower():
        ok = False            # mismatch: no need to look further
        break
    i += 1
    j -= 1

print('YES' if ok else 'NO')
