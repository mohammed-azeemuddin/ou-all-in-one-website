def big(r):
    letters = 'abcdefghijklmnopqrstuvwxyz'
    word = lambda n, pool: ''.join(r.choice(pool) for _ in range(n))
    # long runs of matching letters make the brute force walk far for every start pair
    runs = ''.join(r.choice('ab') * r.randint(50, 300) for _ in range(40))[:1000]
    return [
        'a' * 1000 + '\n' + 'a' * 1000,                       # every pair of starts matches
        word(1000, 'ab') + '\n' + word(1000, 'ab'),
        runs + '\n' + 'a' * 500 + 'b' * 500,
        word(1000, letters) + '\n' + word(999, letters),
    ]
