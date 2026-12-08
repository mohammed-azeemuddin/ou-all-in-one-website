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

def next_char(c):
    # move one place forward, wrapping around
    if c == 'Z': return 'A'
    if c == 'z': return 'a'
    if c == '9': return '0'
    return chr(ord(c) + 1)

if not valid(s):
    print('Error!')
else:
    out = []
    for c in s:
        if c.isalnum():
            for _ in range(n):        # N single steps
                c = next_char(c)
        out.append(c)
    print(''.join(out))
