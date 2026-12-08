a = input().lower().replace(' ', '')
b = input().lower().replace(' ', '')

# Anagrams have the same letters, so sorting both gives the same string.
print('YES' if sorted(a) == sorted(b) else 'NO')
