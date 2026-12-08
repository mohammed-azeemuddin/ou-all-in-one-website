def final_text(typed):
    stack = []
    for ch in typed:
        if ch == '#':
            if stack:
                stack.pop()      # backspace removes the last letter, if any
        else:
            stack.append(ch)
    return stack

a = input().strip()
b = input().strip()
print('YES' if final_text(a) == final_text(b) else 'NO')
