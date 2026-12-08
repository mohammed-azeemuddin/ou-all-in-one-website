import sys

a, b = sys.stdin.read().split()[:2]

total = 0
for i in range(len(a)):              # every start in A
    for j in range(len(b)):          # every start in B
        length = 0
        # grow the two pieces together while their letters match;
        # every length we reach is one more equal pair
        while i + length < len(a) and j + length < len(b) and a[i + length] == b[j + length]:
            length += 1
            total += 1
print(total)
