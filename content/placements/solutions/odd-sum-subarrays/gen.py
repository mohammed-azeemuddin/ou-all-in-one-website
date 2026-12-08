def big(r):
    # Half the maximum N: enough for the O(N^2) scan to run out of time.
    n = 50000
    return [f'{n}\n{j(ints(r, n, -1000, 1000))}']
