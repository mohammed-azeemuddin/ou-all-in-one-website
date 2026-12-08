m = int(input())

def all_same(m, b):
    # Write m in base b and check that every digit equals the last one.
    last = m % b
    while m > 0:
        if m % b != last:
            return False
        m //= b
    return True

# Try bases in order; base m + 1 always works (m is one digit there).
b = 2
while not all_same(m, b):
    b += 1
print(b)
