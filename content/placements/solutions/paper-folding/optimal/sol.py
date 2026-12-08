import sys
from functools import lru_cache

data = list(map(int, sys.stdin.read().split()))
n = data[0]
w = tuple(data[1:1 + n])


@lru_cache(maxsize=None)
def best(strip):
    # cheapest way to fold this strip of stacked weights down to one square
    if len(strip) == 1:
        return 0
    answer = None
    for k in range(1, len(strip)):          # fold between square k - 1 and square k
        left, right = list(strip[:k]), list(strip[k:])
        if len(left) <= len(right):         # lift the left side onto the right
            cost = sum(left)
            for d in range(len(left)):
                right[d] += left[len(left) - 1 - d]
            rest = tuple(right)
        else:                               # lift the right side onto the left
            cost = sum(right)
            for d in range(len(right)):
                left[len(left) - 1 - d] += right[d]
            rest = tuple(left)
        total = cost + best(rest)
        if answer is None or total < answer:
            answer = total
    return answer


print(best(w))
