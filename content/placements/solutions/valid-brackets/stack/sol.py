s = input().strip()
match = {')': '(', ']': '[', '}': '{'}   # closing bracket -> its opening bracket
stack = []
ok = True

for ch in s:
    if ch in '([{':
        stack.append(ch)
    elif not stack or stack.pop() != match[ch]:
        ok = False                       # nothing to close, or the wrong type
        break

# Every opening bracket must have been closed.
print('YES' if ok and not stack else 'NO')
