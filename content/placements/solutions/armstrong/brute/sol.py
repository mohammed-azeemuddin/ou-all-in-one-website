s = input().strip()
n = int(s)
d = len(s)   # number of digits

total = 0
for ch in s:
    digit = int(ch)
    # Raise the digit to the power d by multiplying it d times.
    power = 1
    for _ in range(d):
        power *= digit
    total += power
print('YES' if total == n else 'NO')
