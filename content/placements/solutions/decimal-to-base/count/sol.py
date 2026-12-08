n, b = map(int, input().split())
DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

digits = [0]                 # the number 0 in base b, last digit at the end
for _ in range(n):           # add 1, n times
    i = len(digits) - 1
    while i >= 0 and digits[i] == b - 1:
        digits[i] = 0        # this digit rolls over, carry to the left
        i -= 1
    if i < 0:
        digits.insert(0, 1)  # the carry made a new leading digit
    else:
        digits[i] += 1
print(''.join(DIGITS[d] for d in digits))
