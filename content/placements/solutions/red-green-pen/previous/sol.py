n = int(input())
a = list(map(int, input().split()))

switches = 0
prev_odd = a[0] % 2 != 0          # was the previous number written in green?
for x in a[1:]:
    odd = x % 2 != 0
    if prev_odd and not odd:
        switches += 1             # green to red
    prev_odd = odd

print(switches)
