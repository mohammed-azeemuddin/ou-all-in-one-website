def big(r):
    # Near the largest N: trying every subarray (about N² / 2 sums) runs out of time.
    return [
        f'100000\n{j(ints(r, 100000, -10**4, 10**4))}',
        f'50000\n{j(ints(r, 50000, -10**4, 10**3))}',
    ]
