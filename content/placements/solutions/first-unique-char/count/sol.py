s = input().strip()

# First pass: count every character.
count = {}
for ch in s:
    count[ch] = count.get(ch, 0) + 1

# Second pass: the first character with count 1 is the answer.
answer = '-1'
for ch in s:
    if count[ch] == 1:
        answer = ch
        break
print(answer)
