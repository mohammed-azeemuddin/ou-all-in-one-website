L = int(input())
MOD = 10**9 + 7
START, ONE, OK, NEED = 0, 1, 2, 3   # what the last tile is (NEED = a 3 still waiting for a 1)

# Build every tile sequence one tile at a time, using a stack instead of recursion.
stack = [(0, START)]                 # (metres covered so far, last tile)
count = 0
while stack:
    pos, last = stack.pop()
    if pos == L:
        if last != NEED:             # the row may not end with a waiting 3
            count = (count + 1) % MOD
        continue
    stack.append((pos + 1, ONE))     # a 1 can always go next
    if pos + 3 <= L and last != NEED:
        stack.append((pos + 3, OK if last == ONE else NEED))
print(count)
