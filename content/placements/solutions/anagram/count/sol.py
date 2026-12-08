a = input().lower().replace(' ', '')
b = input().lower().replace(' ', '')

# Add 1 for each letter of a and take 1 away for each letter of b.
count = {}
for ch in a:
    count[ch] = count.get(ch, 0) + 1
for ch in b:
    count[ch] = count.get(ch, 0) - 1

# Anagrams only if every letter ends back at 0.
print('YES' if all(v == 0 for v in count.values()) else 'NO')
