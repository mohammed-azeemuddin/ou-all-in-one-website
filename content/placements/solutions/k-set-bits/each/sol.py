n, k = map(int, input().split())

count = 0
for x in range(n):
    ones = 0
    y = x
    while y > 0:
        ones += y & 1       # the last bit
        y >>= 1             # drop it
    if ones == k:
        count += 1
print(count)
