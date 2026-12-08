s = input().rstrip('\n')

chars = list(s)
# Each time a hyphen is found, take it out and put it at the very front.
for i in range(len(chars)):
    if chars[i] == '-':
        del chars[i]           # everything after i shifts left ...
        chars.insert(0, '-')   # ... and everything shifts right again
print(''.join(chars))
