def big(r):
    # A long array of small values, so many subarrays hit K and the O(N^2) scan runs out of time.
    n = 50000
    return [f'{n}\n{j(ints(r, n, -10, 10))}\n{r.randint(-6, 6)}']
