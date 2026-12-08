s = input().rstrip('\n')

# one pass: how many times does each character appear?
freq = {}
for ch in s:
    freq[ch] = freq.get(ch, 0) + 1

# the answer is the number of characters seen exactly once
print(sum(1 for count in freq.values() if count == 1))
