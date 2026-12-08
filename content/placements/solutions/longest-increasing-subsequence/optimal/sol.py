import bisect

n = int(input())
a = list(map(int, input().split()))

tails = []     # tails[k] = smallest number that ends an increasing subsequence of length k + 1
for x in a:
    k = bisect.bisect_left(tails, x)   # first tail >= x
    if k == len(tails):
        tails.append(x)                # x makes a longer subsequence
    else:
        tails[k] = x                   # x is a smaller ending for length k + 1

print(len(tails))
