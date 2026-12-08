n, m = map(int, input().split())

divisible = 0       # sum of the multiples of n
others = 0          # sum of everything else
for x in range(1, m + 1):
    if x % n == 0:
        divisible += x
    else:
        others += x
print(abs(divisible - others))
