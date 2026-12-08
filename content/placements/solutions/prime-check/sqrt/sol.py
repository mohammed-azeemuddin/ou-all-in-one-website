n = int(input())
prime = n > 1                     # 1 is not prime
d = 2
while prime and d * d <= n:       # a divisor pair always has one side ≤ √n
    if n % d == 0:
        prime = False
    d += 1
print('YES' if prime else 'NO')
