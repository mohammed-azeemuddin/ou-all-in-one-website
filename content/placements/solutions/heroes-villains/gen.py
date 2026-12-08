def big(r):
    # One hero with a lot of health: about half the villains must be removed,
    # so trying 0, 1, 2, ... replays a long fight tens of thousands of times.
    n = 40000
    return [f'{n} 1 {10**9}\n{j(ints(r, n, 1, 100000))}']
