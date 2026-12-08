def big(r):
    # N = 1000 with plenty of coins and cheap operations: about N²/4 (swaps, flips) pairs to try.
    s1 = ''.join(r.choice('01') for _ in range(1000))
    s2 = ''.join('1' if r.random() < 0.6 else '0' for _ in range(1000))
    s3 = ''.join('1' if r.random() < 0.5 else '0' for _ in range(1000))
    s4 = '01' * 500
    return [
        f'1000\n{s1}\n1000000000 1 1',
        f'1000\n{s2}\n900 2 3',
        f'1000\n{s3}\n1000000000 1 2',
        f'1000\n{s4}\n1000000000 1 1',
    ]
