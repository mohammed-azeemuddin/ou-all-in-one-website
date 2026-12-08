def big(r):
    # Close to the maximum N, with many rows in the answer.
    return [
        f'100000 50 1\n{j(ints(r, 100000, 1, 1000))}',
        f'80000 7 1000000\n{j(ints(r, 80000, 1, 10**9))}',
    ]
