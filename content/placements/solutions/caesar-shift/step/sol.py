k = int(input())
message = input()
out = []

for ch in message:
    # Move the character forward one place at a time, K times.
    if 'a' <= ch <= 'z' or 'A' <= ch <= 'Z' or '0' <= ch <= '9':
        for _ in range(k):
            if ch == 'z':
                ch = 'a'
            elif ch == 'Z':
                ch = 'A'
            elif ch == '9':
                ch = '0'
            else:
                ch = chr(ord(ch) + 1)
    out.append(ch)

print(''.join(out))
