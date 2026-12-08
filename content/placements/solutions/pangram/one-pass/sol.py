s = input()
ticked = [False] * 26   # one box per letter
count = 0               # how many boxes are ticked

for ch in s.lower():
    if 'a' <= ch <= 'z':
        box = ord(ch) - ord('a')
        if not ticked[box]:
            ticked[box] = True
            count += 1

print('YES' if count == 26 else 'NO')
