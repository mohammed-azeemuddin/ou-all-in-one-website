a = input().lower().replace(' ', '')
b = input().lower().replace(' ', '')

# For every letter of a, find one matching letter in b and cross it out.
rest = list(b)
ok = True
for ch in a:
    if ch in rest:
        rest.remove(ch)   # searches the list from the start each time
    else:
        ok = False
        break
# Anagrams only if every letter matched and nothing is left over in b.
print('YES' if ok and not rest else 'NO')
