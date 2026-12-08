n = int(input())
a = list(map(int, input().split()))
values = set()
for i in range(n):                    # start of the subarray
    cur = 0
    for j in range(i, n):             # grow the end one step at a time
        cur |= a[j]
        values.add(cur)
print(len(values))
