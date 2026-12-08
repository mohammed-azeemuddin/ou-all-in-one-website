def big(r):
    # Many monsters that can all be beaten one after another: the brute force scans all N every round.
    n = 50000
    return [f'{n} 1000\n{j(ints(r, n, 0, 10**6))}\n{j(ints(r, n, 0, 100))}']
