chars = list(input())        # strings cannot be changed in Python, so use a list

# swap the two ends and move both pointers towards the middle
left, right = 0, len(chars) - 1
while left < right:
    chars[left], chars[right] = chars[right], chars[left]
    left += 1
    right -= 1
print(''.join(chars))
