L, R = map(int, input().split())

# Sieve of Eratosthenes up to R: is_prime[x] stays True only for primes.
is_prime = [True] * (R + 1)
is_prime[0] = False
if R >= 1:
    is_prime[1] = False
p = 2
while p * p <= R:
    if is_prime[p]:
        # cross out the multiples of p, starting at p * p (smaller ones are already crossed out)
        is_prime[p * p::p] = [False] * len(range(p * p, R + 1, p))
    p += 1

primes = [x for x in range(L, R + 1) if is_prime[x]]
print(' '.join(map(str, primes)) if primes else -1)
