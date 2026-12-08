n = int(input())
a = list(map(int, input().split()))

odds, evens = [], []
for x in a:
    if x % 2 != 0:
        odds.append(x)     # odd number
    else:
        evens.append(x)    # even number

print(len(odds) - len(evens))
