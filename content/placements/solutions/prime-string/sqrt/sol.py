def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:           # a divisor above sqrt(n) pairs with one below it
        if n % d == 0:
            return False
        d += 1
    return True


s = input().strip()
ascii_sum = sum(ord(ch) for ch in s)     # add up the ASCII codes
print('Yes' if is_prime(len(s)) and is_prime(ascii_sum) else 'No')
