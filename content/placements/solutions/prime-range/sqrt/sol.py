def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:           # a divisor above sqrt(n) pairs with one below it
        if n % d == 0:
            return False
        d += 1
    return True


L, R = map(int, input().split())
primes = [x for x in range(L, R + 1) if is_prime(x)]   # test every number in the range
print(' '.join(map(str, primes)) if primes else -1)
