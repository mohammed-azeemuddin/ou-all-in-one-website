import sys
sys.setrecursionlimit(10000)

def sort_count(a):
    # returns (a sorted, number of inversions in a)
    if len(a) <= 1:
        return a, 0
    mid = len(a) // 2
    left, inv_left = sort_count(a[:mid])
    right, inv_right = sort_count(a[mid:])
    merged = []
    inv = inv_left + inv_right
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
            inv += len(left) - i         # right[j] is smaller than every left number still waiting
    merged += left[i:] + right[j:]
    return merged, inv

n = int(input())
a = list(map(int, input().split()))
result, swaps = sort_count(a)
print(*result)
print(swaps)
