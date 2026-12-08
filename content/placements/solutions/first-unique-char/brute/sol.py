s = input().strip()

answer = '-1'
# For each character from the left, count how often it appears in the whole string.
for ch in s:
    if s.count(ch) == 1:   # count() walks the whole string every time
        answer = ch
        break
print(answer)
