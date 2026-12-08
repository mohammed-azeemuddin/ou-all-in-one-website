def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):       # try every possible divisor below n
        if n % d == 0:
            return False
    return True


s = input().strip()
ascii_sum = sum(ord(ch) for ch in s)     # add up the ASCII codes
print('Yes' if is_prime(len(s)) and is_prime(ascii_sum) else 'No')
