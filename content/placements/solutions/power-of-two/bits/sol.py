n = int(input())

# A power of two has exactly one 1 bit, and n - 1 clears it.
print('YES' if n & (n - 1) == 0 else 'NO')
