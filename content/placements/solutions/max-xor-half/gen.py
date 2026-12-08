def big(r):
    # The largest N with values up to 2^14 - 1: far too many groups to try one by one.
    return [f'120\n{j(ints(r, 120, 1, 2**14 - 1))}']
