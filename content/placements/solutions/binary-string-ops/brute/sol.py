def apply(x, op, y):
    if op == 'A':
        return x & y   # AND
    if op == 'B':
        return x | y   # OR
    return x ^ y       # C = XOR

s = input().strip()

# Replace the first "bit operator bit" with its result until one bit is left.
while len(s) > 1:
    value = apply(int(s[0]), s[1], int(s[2]))
    s = str(value) + s[3:]   # builds a new, slightly shorter string each time
print(s)
