n = int(input())
for i in range(1, n + 1):             # row i
    for j in range(1, i + 1):         # numbers 1 to i
        print(j, end=' ' if j < i else '\n')
