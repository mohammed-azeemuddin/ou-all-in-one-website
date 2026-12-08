x = int(input())
y = int(input())
d = 0
while True:
    if (x + d) % y == 0:              # check the larger side first: it wins a tie
        print(x + d)
        break
    if (x - d) % y == 0:
        print(x - d)
        break
    d += 1
