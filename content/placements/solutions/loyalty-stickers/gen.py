def big(r):
    tests = []
    # Big numbers (64-bit) and enough customers that trying every group is hopeless.
    for n, R, B in ((800, 10**9, 4 * 10**11), (800, 6 * 10**8, 10**11)):
        lines = [str(n)]
        for _ in range(n):
            lines.append(f'{r.randint(0, R)} {r.randint(0, 10**9)}')
        lines.append(f'{R} {B}')
        tests.append('\n'.join(lines))
    return tests
