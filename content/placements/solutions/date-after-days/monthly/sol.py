import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[0].split('.'))
n = int(data[1])


def is_leap(year):
    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0


def days_in(month, year):
    if month == 2:
        return 29 if is_leap(year) else 28
    return 30 if month in (4, 6, 9, 11) else 31


# While n goes past the end of this month, jump to the 1st of the next month.
while d + n > days_in(m, y):
    n -= days_in(m, y) - d + 1     # days used to reach the 1st of next month
    d = 1
    m += 1
    if m > 12:
        m = 1
        y += 1
d += n                             # the rest fits inside this month
print(f"{d:02d}.{m:02d}.{y:04d}")
