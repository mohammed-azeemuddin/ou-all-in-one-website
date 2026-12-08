n = int(input())
row = ''
for i in range(1, n + 1):
    row = str(i) if i == 1 else row + ' ' + str(i)   # row i = row i - 1 plus " i"
    print(row)
