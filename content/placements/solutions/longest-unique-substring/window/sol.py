s = input().strip()
last = {}        # character -> the last position where we saw it
left = 0         # the window s[left..i] never has a repeat
best = 0

for i, ch in enumerate(s):
    if ch in last and last[ch] >= left:
        left = last[ch] + 1    # jump just past the old copy of ch
    last[ch] = i
    best = max(best, i - left + 1)

print(best)
