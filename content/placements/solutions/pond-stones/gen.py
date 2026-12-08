def big(r):
    tests = []

    # A snake: the only way down is to walk every row end to end, so the answer is (n - 1)^2.
    n = 330
    height = [[0] * n for _ in range(n)]
    colour = [[0] * n for _ in range(n)]
    for row in range(n):
        for c in range(n):
            idx = row * n + (c if row % 2 == 0 else n - 1 - c)
            height[row][c] = n * n - idx
            if c == 0:
                colour[row][c] = 3 + (row // 2) % 2
            elif c == n - 1:
                colour[row][c] = 3 + ((row + 1) // 2) % 2
            else:
                colour[row][c] = 1 + c % 2
    tests.append(f'{n}\n' + '\n'.join(j(x) for x in height) + '\n' + '\n'.join(j(x) for x in colour))

    # Bands separated by "wall" rows of tall stones (which can never be jumped onto) with a few
    # gaps. Inside a band the stones slope down towards a gap of the wall below, and some random
    # tall stones block the way, so the path has to wander sideways to get through each wall.
    for n, band, tall in ((330, 33, 0.12), (330, 15, 0.08)):
        top_height = (n + 1) * 1000
        height = [[0] * n for _ in range(n)]
        colour = [[1 + (row + c) % 2 for c in range(n)] for row in range(n)]
        walls = []
        g = r.randrange(n)
        for top in range(0, n, band):
            # gaps of the wall at the end of this band; the main gap moves at most 40 columns
            g = min(n - 1, max(0, g + r.randint(-40, 40)))
            gaps = [g] + [c for c in r.sample(range(n), r.randint(0, 2)) if c != g]
            for row in range(top, min(n, top + band)):
                for c in range(n):
                    height[row][c] = (n - row) * 1000 + abs(c - g)
                    if row > top and c != g and r.random() < tall:   # first row and column g stay open
                        height[row][c] = top_height
            if top + band - 1 < n - 1:
                walls.append((top + band - 1, gaps))
        for row, gaps in walls:                          # the last row of each band is a wall
            for c in range(n):
                height[row][c] = (n - row) * 1000 + abs(c - gaps[0]) if c in gaps else top_height
            for c in gaps:                               # keep the stones just above and below a gap open
                for rr in (row - 1, row + 1):
                    if height[rr][c] == top_height:
                        height[rr][c] = (n - rr) * 1000 + abs(c - gaps[0])
        tests.append(f'{n}\n' + '\n'.join(j(x) for x in height) + '\n' + '\n'.join(j(x) for x in colour))
    return tests
