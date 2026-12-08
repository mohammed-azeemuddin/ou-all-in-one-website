import sys
from itertools import product

data = sys.stdin.read().split()
n, k, r = int(data[0]), int(data[1]), int(data[2])

def blocks_ok(colours):
    # Split the street into blocks and check the count and the sizes.
    sizes = []
    for i, c in enumerate(colours):
        if i > 0 and c == colours[i - 1]:
            sizes[-1] += 1
        else:
            sizes.append(1)
    return len(sizes) == r and min(sizes) >= 2

# product() lists every colouring in lexicographic order, so the first valid one is the answer.
answer = [-1]
for colours in product(range(1, k + 1), repeat=n):
    if blocks_ok(colours):
        answer = colours
        break
print(*answer)
