n = int(input())
memo = [0] * (n + 1)                  # memo[i] = F(i), 0 while unknown

def fib(i):
    if i <= 2:
        return 1
    if memo[i] == 0:
        memo[i] = fib(i - 1) + fib(i - 2)   # work it out only once
    return memo[i]

total = 0
for i in range(1, n + 1):
    total += fib(i)
print(fib(n), total)
