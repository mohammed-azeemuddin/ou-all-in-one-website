V, W = map(int, input().split())

answer = 'INVALID'
for four in range(V + 1):            # try every possible number of four-wheelers
    two = V - four
    if 2 * two + 4 * four == W:      # do the wheels add up?
        answer = f'{two} {four}'
        break
print(answer)
