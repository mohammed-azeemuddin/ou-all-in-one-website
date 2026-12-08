k = int(input())
message = input()
out = []

for ch in message:
    if 'a' <= ch <= 'z':
        out.append(chr((ord(ch) - ord('a') + k) % 26 + ord('a')))
    elif 'A' <= ch <= 'Z':
        out.append(chr((ord(ch) - ord('A') + k) % 26 + ord('A')))
    elif '0' <= ch <= '9':
        out.append(str((int(ch) + k) % 10))
    else:
        out.append(ch)          # other characters stay the same

print(''.join(out))
