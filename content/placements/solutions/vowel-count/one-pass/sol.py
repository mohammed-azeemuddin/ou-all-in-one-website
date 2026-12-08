s = input()

vowels = set('aeiou')
count = 0
for ch in s:
    if ch.lower() in vowels:    # is this character a vowel?
        count += 1

print(count)
