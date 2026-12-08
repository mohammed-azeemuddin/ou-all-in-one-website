s = input().rstrip('\n')

# One pass: count the hyphens and collect the other characters in order.
hyphens = 0
others = []
for ch in s:
    if ch == '-':
        hyphens += 1
    else:
        others.append(ch)
print('-' * hyphens + ''.join(others))
