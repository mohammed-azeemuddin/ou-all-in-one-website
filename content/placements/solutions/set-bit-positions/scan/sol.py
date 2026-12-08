n = int(input())

count = 0
low = -1
high = -1
pos = 0
while n > 0:
    if n % 2 == 1:          # the bit at this position is 1
        count += 1
        if low == -1:
            low = pos       # the first 1 from the right
        high = pos          # the latest 1 seen so far
    n //= 2                 # move to the next bit
    pos += 1
print(f'{count}#{low}#{high}')
