def fib(n):
    # straight from the definition
    if n <= 2:
        return 1
    return fib(n - 1) + fib(n - 2)

n = int(input())
total = 0
for i in range(1, n + 1):
    total += fib(i)
print(fib(n), total)
