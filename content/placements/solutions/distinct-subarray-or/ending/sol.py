n = int(input())
a = list(map(int, input().split()))
cur = set()                           # ORs of the subarrays that end at the current element
values = set()
for x in a:
    cur = {x | v for v in cur}        # extend every subarray ending one step earlier
    cur.add(x)                        # and the subarray holding x alone
    values |= cur
print(len(values))
