import sys

data = sys.stdin.read().split()
n = int(data[0])

# Store every item first: name, price and quantity.
names, prices, qtys = [], [], []
for i in range(n):
    names.append(data[1 + 3 * i])
    prices.append(float(data[2 + 3 * i]))
    qtys.append(float(data[3 + 3 * i]))

# Then add up price × quantity for every item.
total = 0.0
for i in range(n):
    total += prices[i] * qtys[i]
print(f"{total / n:.2f}")
