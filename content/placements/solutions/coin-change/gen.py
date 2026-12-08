def big(r):
    # The largest amount with many coin values: the plain recursion cannot finish.
    coins = r.sample(range(1, 1001), 100)
    return [f'100\n{j(coins)}\n10000']
