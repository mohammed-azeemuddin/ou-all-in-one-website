s = input().rstrip('\n')
has_upper = has_digit = has_bad = False

# One pass: set a flag for each rule the character touches.
for c in s:
    if 'A' <= c <= 'Z':
        has_upper = True
    elif '0' <= c <= '9':
        has_digit = True
    elif c == ' ' or c == '/':
        has_bad = True

ok = len(s) >= 8 and has_upper and has_digit and not has_bad and not ('0' <= s[0] <= '9')
print('Valid' if ok else 'Invalid')
