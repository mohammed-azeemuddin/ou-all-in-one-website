def big(r):
    tests = []
    # Many saplings and pots, so checking every pot for every sapling is far too slow.
    n = m = 60000
    tests.append(f'{n} {m}\n{j(ints(r, n, 1, 10**6))}\n{j(ints(r, m, 1, 10**6))}')
    n = m = 40000                        # pots are narrower overall, so many saplings miss out
    tests.append(f'{n} {m}\n{j(ints(r, n, 1, 10**9))}\n{j(ints(r, m, 1, 4 * 10**8))}')
    return tests
