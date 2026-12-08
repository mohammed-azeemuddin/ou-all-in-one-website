def big(r):
    # Many trains in one day: comparing every pair is far too slow.
    n = 30000; rows = []
    for _ in range(n):
        a = r.randint(0, 1400); d = min(1439, a + r.randint(0, 40))
        rows.append(f'{a // 60:02d}:{a % 60:02d} {d // 60:02d}:{d % 60:02d}')
    return [f'{n}\n' + '\n'.join(rows)]
