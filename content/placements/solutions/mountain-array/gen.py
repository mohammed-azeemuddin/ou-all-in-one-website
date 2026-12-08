def big(r):
    # A long, nearly mountain-shaped array, so comparing every pair runs out of time.
    n = 40000
    b = r.randint(-10**8, 10**8)
    a = [b + min(i, n - 1 - i) + (r.randint(-3, 3) if r.random() < 0.4 else 0) for i in range(n)]
    return [f'{n}\n{j(a)}']
