def big(r):
    # N = 100 heavy containers: the plain recursion would need 2^100 steps.
    tests = []
    w = ints(r, 100, 1, 1000)
    tests.append(f'100\n{j(w)}\n8000 45000 5000')
    w = ints(r, 100, 100, 200)
    tot = sum(w)
    tests.append(f'100\n{j(w)}\n{tot // 2 + 500} {tot // 2 + 500} 400')
    w = ints(r, 100, 1, 50)
    tests.append(f'100\n{j(w)}\n100000 1000 100000')
    return tests
