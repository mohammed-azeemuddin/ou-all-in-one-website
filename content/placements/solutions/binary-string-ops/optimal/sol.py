s = input().strip()

value = int(s[0])
# Operators sit at odd positions; the bit after each one is its right side.
for i in range(1, len(s), 2):
    op, bit = s[i], int(s[i + 1])
    if op == 'A':
        value = value & bit   # AND
    elif op == 'B':
        value = value | bit   # OR
    else:
        value = value ^ bit   # C = XOR
print(value)
