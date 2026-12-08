s = input().strip()

first = {0: -1}      # first[t] = the first index where the running total was t (0 before the string)
total = 0            # running total: +1 for every '1', -1 for every '0'
best = 0
for i, ch in enumerate(s):
    total += 1 if ch == '1' else -1
    if total in first:
        # same total as at first[total]: everything after that index is balanced
        best = max(best, i - first[total])
    else:
        first[total] = i
print(best)
