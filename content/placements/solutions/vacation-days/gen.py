def big(r):
    # Many appointments, so checking every pair runs out of time.
    n = 10**9
    days = sorted(set(r.randint(1, n) for _ in range(60000)))
    return [f'{n} {len(days)} {r.randint(0, 50)}\n{j(days)}']
