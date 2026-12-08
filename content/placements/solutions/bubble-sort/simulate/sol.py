n = int(input())
a = list(map(int, input().split()))
swaps = 0
for i in range(n - 1):
    swapped = False
    for j in range(n - 1 - i):          # the last i numbers are already in place
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]
            swaps += 1
            swapped = True
    if not swapped:                     # no swap in a whole pass: already sorted
        break
print(*a)
print(swaps)
