m = int(input())

def all_same(m, b):
    # Write m in base b and check that every digit equals the last one.
    last = m % b
    while m > 0:
        if m % b != last:
            return False
        m //= b
    return True

answer = None

# Bases with b * b <= m: m has 3 or more digits, so check them one by one.
b = 2
while b * b <= m:
    if all_same(m, b):
        answer = b
        break
    b += 1

if answer is None:
    # Two equal digits d d: m = d * (b + 1) with d < b, so b = m / d - 1 for a divisor d.
    answer = m + 1          # one digit in base m + 1 if nothing else works
    d = 1
    while d * d <= m:
        if m % d == 0:
            base = m // d - 1
            if base > d and base * base > m:
                answer = min(answer, base)
        d += 1
print(answer)
