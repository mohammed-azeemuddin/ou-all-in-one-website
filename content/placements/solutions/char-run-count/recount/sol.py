s = input().strip()
n = len(s)

out = []
for i in range(n):
    # count how far s[i] repeats, starting at i (this is redone inside every run)
    j = i
    while j < n and s[j] == s[i]:
        j += 1
    if i == 0 or s[i] != s[i - 1]:   # only the start of a run is written out
        out.append(s[i] + str(j - i))
print(''.join(out))
