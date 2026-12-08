s = input().strip()

count = [0] * 26          # count[k] = how many times letter k ('a' + k) appears
order = []                # letters in order of first appearance
for ch in s:
    k = ord(ch) - ord('a')
    count[k] += 1
    if count[k] == 1:
        order.append(ch)  # first time we see this letter

print(' '.join(f'{ch}{count[ord(ch) - ord("a")]}' for ch in order))
