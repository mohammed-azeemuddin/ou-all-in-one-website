s = input()

result = ''
for ch in s:
    result = ch + result     # put each character in front: a new string is built every time
print(result)
