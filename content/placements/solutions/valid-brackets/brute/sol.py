s = input().strip()
pairs = ('()', '[]', '{}')

while True:
    # Find the first opening bracket that is directly followed by its own closing bracket.
    found = -1
    for i in range(len(s) - 1):
        if s[i:i + 2] in pairs:
            found = i
            break
    if found == -1:
        break                      # stuck: nothing more can be deleted
    s = s[:found] + s[found + 2:]  # delete the pair and start again

print('YES' if s == '' else 'NO')
