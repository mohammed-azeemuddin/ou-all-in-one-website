s = input().strip().lower()     # ignore case

reversed_s = ''.join(reversed(s))   # a copy with the characters in reverse order
print('YES' if s == reversed_s else 'NO')
