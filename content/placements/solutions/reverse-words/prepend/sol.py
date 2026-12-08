words = input().split()

answer = ''
for w in words:
    # put the new word in front of everything so far
    answer = w if answer == '' else w + ' ' + answer

print(answer)
