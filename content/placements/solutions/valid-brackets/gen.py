def big(r):
    # Deeply nested strings of length 10^5 (the limit): the deleting idea needs about N/2 rounds.
    half = 50000
    opens = [r.choice('([{') for _ in range(half)]
    close = {'(': ')', '[': ']', '{': '}'}
    nested = ''.join(opens) + ''.join(close[c] for c in reversed(opens))
    # Same string with the very last bracket swapped for a wrong type: the answer is NO.
    last = nested[-1]
    wrong = nested[:-1] + (']' if last != ']' else ')')
    return [nested, wrong]
