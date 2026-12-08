s = input().rstrip('\n')

long_enough = len(s) >= 8

has_upper = False
for c in s:
    if 'A' <= c <= 'Z':
        has_upper = True

has_digit = False
for c in s:
    if '0' <= c <= '9':
        has_digit = True

no_bad = True
for c in s:
    if c == ' ' or c == '/':
        no_bad = False

starts_ok = not ('0' <= s[0] <= '9')

ok = long_enough and has_upper and has_digit and no_bad and starts_ok
print('Valid' if ok else 'Invalid')
