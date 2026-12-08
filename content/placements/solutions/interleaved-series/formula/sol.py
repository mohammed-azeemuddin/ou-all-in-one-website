n = int(input())

# Odd position n holds the natural number (n + 1) / 2.
# Even position n holds the square of n / 2.
if n % 2 == 1:
    print((n + 1) // 2)
else:
    print((n // 2) ** 2)
