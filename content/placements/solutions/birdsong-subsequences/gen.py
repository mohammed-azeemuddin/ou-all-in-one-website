def big(r):
    # Long enough that listing every recording one by one is hopeless,
    # small enough that adding up each window directly still passes.
    def song(n, letters):
        return ''.join(r.choice(letters) for _ in range(n))
    return [
        f'{song(120, "abcd")}\n12\n120',
        f'{song(150, "ab")}\n20\n150',
        f'{song(150, "abcdefghij")}\n15\n10',
    ]
