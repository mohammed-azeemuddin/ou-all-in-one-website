n = int(input())

mask = (1 << n.bit_length()) - 1    # all 1s, as many bits as n has
print(n ^ mask)                     # XOR with 1 flips each bit
