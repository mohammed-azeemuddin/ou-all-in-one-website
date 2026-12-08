def big(r):
    # Large ratings (the total needs 64 bits); big enough that trying every group is hopeless.
    tests = []
    for n, topics, k, q in [(2000, 50, 250, 10), (2000, 500, 200, 3)]:
        lines = [str(n)]
        for _ in range(n):
            lines.append(f'{r.randint(1, 10**9)} {r.randint(1, topics)}')
        lines.append(f'{k} {q}')
        tests.append('\n'.join(lines))
    return tests
