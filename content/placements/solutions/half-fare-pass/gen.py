def big(r):
    # Maximum N, plenty of money and cheap fares: every buy day is valid, so trying each one costs N days of work.
    n = 20000
    pay = ints(r, n, 5000, 10000)
    fare = ints(r, n, 0, 1000)
    return [
        f'{n} 1000000 3 100\n{j(pay)}\n{j(fare)}',
        f'{n} 500000 0 5000\n{j(ints(r, n, 0, 10000))}\n{j(ints(r, n, 0, 10000))}',
    ]
