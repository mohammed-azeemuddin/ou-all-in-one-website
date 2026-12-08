s = input().strip()
d = input().strip()

remove = -1
for i in range(len(s)):
    if s[i] == d:
        remove = i                            # remember the last copy seen so far
        if i + 1 < len(s) and s[i + 1] > d:   # a bigger digit moves left: best choice
            break
print(s[:remove] + s[remove + 1:])
