def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):       # try every possible divisor below n
        if n % d == 0:
            return False
    return True


L, R = map(int, input().split())
primes = [x for x in range(L, R + 1) if is_prime(x)]   # test every number in the range
print(' '.join(map(str, primes)) if primes else -1)
