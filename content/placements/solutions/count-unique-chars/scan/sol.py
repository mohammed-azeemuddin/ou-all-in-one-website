s = input().rstrip('\n')

answer = 0
for i in range(len(s)):
    # count how many times s[i] appears, scanning the whole string
    count = 0
    for ch in s:
        if ch == s[i]:
            count += 1
            if count > 1:
                break            # a second copy: s[i] is repeated, stop early
    if count == 1:
        answer += 1
print(answer)
