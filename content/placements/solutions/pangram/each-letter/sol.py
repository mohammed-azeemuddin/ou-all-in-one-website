s = input().lower()
answer = 'YES'

# Search the whole line for each letter; one missing letter is enough for NO.
for letter in 'abcdefghijklmnopqrstuvwxyz':
    if letter not in s:
        answer = 'NO'
        break

print(answer)
