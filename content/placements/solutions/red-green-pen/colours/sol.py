n = int(input())
a = list(map(int, input().split()))

# G for odd numbers (green pen), R for even numbers (red pen)
colours = ['G' if x % 2 != 0 else 'R' for x in a]

switches = 0
for i in range(1, n):
    if colours[i - 1] == 'G' and colours[i] == 'R':
        switches += 1        # green pen put down, red pen picked up

print(switches)
