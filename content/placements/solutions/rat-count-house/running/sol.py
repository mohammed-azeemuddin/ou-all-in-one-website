import sys

data = list(map(int, sys.stdin.read().split()))
r, u, n = data[0], data[1], data[2]
food = data[3:3 + n]
need = r * u

answer = 0                           # stays 0 if all houses are not enough
total = 0
for i in range(n):
    total += food[i]                 # running total of houses 1..i+1
    if total >= need:
        answer = i + 1
        break
print(answer)
