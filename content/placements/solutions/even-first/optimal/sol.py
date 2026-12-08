import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

evens = [x for x in a if x % 2 == 0]    # first pass: even numbers in order
odds = [x for x in a if x % 2 != 0]     # second pass: odd numbers in order
print(*(evens + odds))
