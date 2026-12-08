n = int(input())

low = (n & -n).bit_length() - 1     # n & -n keeps only the lowest 1 bit
high = n.bit_length() - 1           # the highest 1 is the last bit of n

count = 0
x = n
while x:
    x &= x - 1                      # clear the lowest 1 bit
    count += 1
print(f'{count}#{low}#{high}')
