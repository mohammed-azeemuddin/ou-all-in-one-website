a = input().strip()
b = input().strip()
m = len(b)

# Row i of the table only needs row i - 1, so keep just two rows.
prev = [0] * (m + 1)                 # row i - 1
for x in a:
    cur = [0] * (m + 1)              # row i
    for j in range(1, m + 1):
        if x == b[j - 1]:
            cur[j] = prev[j - 1] + 1             # match: extend
        else:
            cur[j] = max(prev[j], cur[j - 1])    # drop a character
    prev = cur
print(prev[m])
