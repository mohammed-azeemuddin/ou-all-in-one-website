a, b = input().split()

width = max(len(a), len(b))
a = a.zfill(width)       # put zeros in front so both have the same length
b = b.zfill(width)

carry = 0
count = 0
for i in range(width - 1, -1, -1):      # last column first, like on paper
    s = int(a[i]) + int(b[i]) + carry
    carry = 1 if s >= 10 else 0
    count += carry
print(count)
