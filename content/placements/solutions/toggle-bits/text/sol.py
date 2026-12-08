n = int(input())

bits = bin(n)[2:]                                     # e.g. 10 -> '1010'
flipped = ''.join('0' if c == '1' else '1' for c in bits)
print(int(flipped, 2))                                # read it back as binary
