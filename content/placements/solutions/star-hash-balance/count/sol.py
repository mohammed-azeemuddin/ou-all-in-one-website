s = input().strip()
balance = 0

for ch in s:
    if ch == '*':
        balance += 1
    elif ch == '#':
        balance -= 1

print(balance)
