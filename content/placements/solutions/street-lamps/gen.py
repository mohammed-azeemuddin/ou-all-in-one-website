def big(r):
    # Maximum N with G = 10: the numbers P[i] - i*G spread over about 10^5 values, so trying every x is slow.
    return [
        f'10000 10\n{j(ints(r, 10000, 0, 10000))}',
        f'10000 7\n{j(ints(r, 10000, 0, 10000))}',
    ]
