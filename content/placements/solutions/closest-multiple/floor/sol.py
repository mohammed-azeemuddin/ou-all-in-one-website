x = int(input())
y = int(input())
lo = (x // y) * y                     # // rounds down, also for negative x
hi = lo + y
print(hi if hi - x <= x - lo else lo) # a tie goes to the larger one
