def big(r):
    n = 100000
    tests = []
    for k, rr in [(60000, 60000), (99000, 50000)]:
        tests.append(f'{n} {k} {rr}\n{j(ints(r, n, -10000, 10000))}')
    # the right end is worth more on average, so the best split takes many right cards
    cards = [r.randint(-10000, 10000) + (3000 if i > n // 2 else -3000) for i in range(n)]
    cards = [max(-10000, min(10000, c)) for c in cards]
    tests.append(f'{n} 70000 40000\n{j(cards)}')
    return tests
