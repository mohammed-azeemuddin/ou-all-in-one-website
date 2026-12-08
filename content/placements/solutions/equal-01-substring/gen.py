def big(r):
    # Long binary strings near the limit, where checking every substring is far too slow.
    return [
        ''.join(r.choice('01') for _ in range(60000)),
        ''.join(r.choice('01') for _ in range(100000)),
    ]
