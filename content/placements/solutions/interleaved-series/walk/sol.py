n = int(input())

# Write the mixed series term by term until we reach position n.
nat = 0      # how many natural numbers we have written
sq = 0       # how many squares we have written
term = 0
for pos in range(1, n + 1):
    if pos % 2 == 1:        # odd positions: next natural number
        nat += 1
        term = nat
    else:                   # even positions: next square
        sq += 1
        term = sq * sq
print(term)
