chars = list(input().strip())

# While both kinds are present, remove one * and one # together.
while '*' in chars and '#' in chars:
    chars.remove('*')
    chars.remove('#')

# Only one kind (or nothing) is left now.
if chars and chars[0] == '#':
    print(-len(chars))
else:
    print(len(chars))
