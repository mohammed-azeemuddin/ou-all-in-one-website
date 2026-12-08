s = input().strip()

done = []                 # characters already counted, in order of first appearance
parts = []
for ch in s:
    if ch in done:
        continue          # already counted
    done.append(ch)
    count = 0
    for other in s:       # scan the whole word again to count ch
        if other == ch:
            count += 1
    parts.append(f'{ch}{count}')

print(' '.join(parts))
