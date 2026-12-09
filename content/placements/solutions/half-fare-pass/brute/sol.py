import sys

data = sys.stdin.read().split()
n, m, h, c = int(data[0]), int(data[1]), int(data[2]), int(data[3])
pay = [int(v) for v in data[4:4 + n]]
fare = [int(v) for v in data[4 + n:4 + 2 * n]]


def simulate(buy_day):
    # buy_day = -1 means never buy. Returns the final money, or None if it ever goes below 0.
    money = m
    for i in range(n):
        f = fare[i]
        if i == buy_day:
            money -= c
        if buy_day != -1 and i >= buy_day:
            f = (f + 1) // 2
        money += pay[i] - h - f
        if money < 0:
            return None
    return money


best = -1
for buy in range(-1, n):  # -1: no pass; otherwise the day (0-based) we buy it
    res = simulate(buy)
    if res is not None and res > best:
        best = res
print(best)
