def is_prime(n):
    if n < 2:
        return False
    if n < 4:
        return True                   # 2 and 3
    if n % 2 == 0 or n % 3 == 0:
        return False
    d = 5
    while d * d <= n:                 # try only 6k - 1 and 6k + 1
        if n % d == 0 or n % (d + 2) == 0:
            return False
        d += 6
    return True

n = int(input())
print('YES' if is_prime(n) else 'NO')
