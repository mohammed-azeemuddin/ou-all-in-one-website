import sys

data = sys.stdin.read().split()
n = int(data[0])

# Add price × quantity as each item is read; nothing else needs to be kept.
total = 0.0
for i in range(n):
    price = float(data[2 + 3 * i])
    qty = float(data[3 + 3 * i])
    total += price * qty
print(f"{total / n:.2f}")
