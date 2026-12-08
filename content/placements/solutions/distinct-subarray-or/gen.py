def big(r):
    # Large arrays: random values, and single-bit values (many different ORs end at each place).
    return [
        f'50000\n{j(ints(r, 50000, 0, 10**9))}',
        f'30000\n{j([1 << r.randint(0, 29) for _ in range(30000)])}',
    ]
