def big(r):
    tests = []
    # Big rooms with small buckets, so trying every bucket count is far too slow.
    # (S, a, b): buckets cheaper per litre, a bucket costing about S litres, and S = 1.
    for s, a, b in ((7, 1000, 6500), (5, 300, 1490), (1, 5, 4)):
        n = 80000
        liters = ints(r, n, 1, 10**9)
        tests.append(f'{n}\n{j(liters)}\n{s} {a} {b}')
    return tests
