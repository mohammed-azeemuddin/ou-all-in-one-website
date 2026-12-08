s = input().strip()
n = int(input())

def valid(s):
    digit = upper = lower = special = False
    for c in s:
        if c.isdigit(): digit = True
        elif c.isupper(): upper = True
        elif c.islower(): lower = True
        else: special = True          # not a letter or digit
    return len(s) >= 8 and digit and upper and lower and special

def shift(c, first, size):
    # place in the alphabet (or digits), plus n, wrapped with the remainder
    return chr((ord(c) - ord(first) + n) % size + ord(first))

if not valid(s):
    print('Error!')
else:
    out = []
    for c in s:
        if c.isupper(): c = shift(c, 'A', 26)
        elif c.islower(): c = shift(c, 'a', 26)
        elif c.isdigit(): c = shift(c, '0', 10)
        out.append(c)
    print(''.join(out))
