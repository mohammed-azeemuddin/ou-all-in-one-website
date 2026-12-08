n, b = map(int, input().split())
DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

if n == 0:
    print('0')
else:
    out = []
    while n > 0:
        out.append(DIGITS[n % b])   # the last digit in base b
        n //= b                     # remove it
    print(''.join(reversed(out)))   # digits came out right to left
