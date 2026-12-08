def prev_kept(s, i):
    # Move i left to the next letter that is not deleted by a later #; -1 if none.
    skip = 0
    while i >= 0:
        if s[i] == '#':
            skip += 1
        elif skip > 0:
            skip -= 1
        else:
            return i
        i -= 1
    return -1

a = input().strip()
b = input().strip()
i, j = len(a) - 1, len(b) - 1
same = True
while True:
    i = prev_kept(a, i)
    j = prev_kept(b, j)
    if i < 0 or j < 0:
        same = i < 0 and j < 0   # both texts must run out together
        break
    if a[i] != b[j]:
        same = False
        break
    i -= 1
    j -= 1

print('YES' if same else 'NO')
