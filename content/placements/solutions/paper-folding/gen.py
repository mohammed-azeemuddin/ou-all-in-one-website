def big(r):
    # The largest strips allowed (N = 14, 13) with full-range weights.
    return [f'14\n{j(ints(r, 14, 1, 1000))}', f'14\n{j(ints(r, 14, 1, 1000))}', f'13\n{j(ints(r, 13, 1, 1000))}']
