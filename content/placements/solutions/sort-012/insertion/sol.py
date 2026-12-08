n = int(input())
a = list(map(int, input().split()))
for i in range(1, n):
    x = a[i]
    j = i - 1
    while j >= 0 and a[j] > x:        # shift bigger values one place right
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = x                      # drop x into the gap
print(*a)
