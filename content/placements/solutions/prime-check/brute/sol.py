n = int(input())
prime = n > 1                     # 1 is not prime
d = 2
while prime and d < n:            # try every divisor from 2 to n - 1
    if n % d == 0:
        prime = False
    d += 1
print('YES' if prime else 'NO')
