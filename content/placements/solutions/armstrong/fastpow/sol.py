def power(base, exp):
    # Square-and-multiply: about log2(exp) steps instead of exp steps.
    result = 1
    while exp > 0:
        if exp % 2 == 1:
            result *= base
        base *= base
        exp //= 2
    return result

n = int(input())

# Count the digits (0 still has one digit).
d, m = 1, n // 10
while m > 0:
    d += 1
    m //= 10

# Peel off digits with % 10 and add digit^d.
total, m = 0, n
while True:
    total += power(m % 10, d)
    m //= 10
    if m == 0:
        break
print('YES' if total == n else 'NO')
