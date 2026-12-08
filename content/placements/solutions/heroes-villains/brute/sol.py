import sys

data = list(map(int, sys.stdin.read().split()))
n, m, H = data[0], data[1], data[2]
v = data[3:3 + n]

def win(s):
    # Remove the first s villains, then play out the fight.
    heroes, h, i = m, H, s
    while i < n:
        if heroes == 0:
            return False
        if h > v[i]:          # villain falls, hero keeps fighting
            h -= v[i]
            i += 1
        elif h == v[i]:       # both are out
            heroes -= 1
            h = H
            i += 1
        else:                 # hero is out, villain stays
            heroes -= 1
            h = H
    return True

# Try removing 0, 1, 2, ... villains; removing all n always works.
s = 0
while not win(s):
    s += 1
print(s)
