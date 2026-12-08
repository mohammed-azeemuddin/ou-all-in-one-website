s = input().strip()

ends_with_7 = s[-1] == '7'
r = 0
for ch in s:                     # long division by 7, from the left
    r = (r * 10 + int(ch)) % 7
print('Buzz' if ends_with_7 or r == 0 else 'Not Buzz')
