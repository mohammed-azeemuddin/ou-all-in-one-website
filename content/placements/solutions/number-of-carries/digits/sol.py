a, b = map(int, input().split())

carry = 0
count = 0
while a > 0 or b > 0:
    s = a % 10 + b % 10 + carry     # last digits plus the carry from the right
    carry = 1 if s >= 10 else 0
    count += carry
    a //= 10                        # drop the last digit
    b //= 10
print(count)
