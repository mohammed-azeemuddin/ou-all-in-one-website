def retype(typed):
    text = ''
    for ch in typed:
        if ch == '#':
            text = text[:-1]   # backspace: copy the text without its last letter
        else:
            text = text + ch   # copy the text with the new letter at the end
    return text

a = input().strip()
b = input().strip()
print('YES' if retype(a) == retype(b) else 'NO')
