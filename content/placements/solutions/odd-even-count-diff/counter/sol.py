n = int(input())
a = list(map(int, input().split()))

diff = 0                 # odd count minus even count so far
for x in a:
    if x % 2 != 0:
        diff += 1        # odd
    else:
        diff -= 1        # even

print(diff)
