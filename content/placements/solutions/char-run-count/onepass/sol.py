s = input().strip()

out = []
count = 1                            # length of the current run so far
for i in range(1, len(s) + 1):
    if i < len(s) and s[i] == s[i - 1]:
        count += 1                   # the run goes on
    else:
        out.append(s[i - 1] + str(count))   # the run ended at i - 1: write it out
        count = 1
print(''.join(out))
