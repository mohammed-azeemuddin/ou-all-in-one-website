n = int(input())

# Double p until it reaches or passes N.
p = 1
while p < n:
    p *= 2
print('YES' if p == n else 'NO')
