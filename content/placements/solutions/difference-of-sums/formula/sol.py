n, m = map(int, input().split())

total = m * (m + 1) // 2            # 1 + 2 + ... + m
k = m // n                          # how many multiples of n are in 1..m
divisible = n * k * (k + 1) // 2    # n + 2n + ... + kn
others = total - divisible
print(abs(divisible - others))
