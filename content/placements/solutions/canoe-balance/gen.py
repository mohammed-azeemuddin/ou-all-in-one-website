def big(r):
    # N = 200 at the limit: about 4^66 ways to pick the front seats, far too many to try one by one.
    fam3 = '\n'.join(f'{1 + i // 3} {r.randint(1, 100)}' for i in range(200))
    fam1 = '\n'.join(f'{i + 1} {r.randint(1, 100)}' for i in range(200))
    return [f'200\n{fam3}', f'200\n{fam1}']
