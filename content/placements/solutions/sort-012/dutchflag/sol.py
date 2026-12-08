n = int(input())
a = list(map(int, input().split()))
low, mid, high = 0, 0, n - 1          # [0, low) = 0s, [low, mid) = 1s, (high, n) = 2s
while mid <= high:
    if a[mid] == 0:
        a[low], a[mid] = a[mid], a[low]
        low += 1
        mid += 1
    elif a[mid] == 1:
        mid += 1
    else:
        a[mid], a[high] = a[high], a[mid]
        high -= 1                     # the value from high is not checked yet, so mid stays
print(*a)
