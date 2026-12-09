import sys
import threading

def main():
    data = sys.stdin.read().split()
    n, a, b, p = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    c = list(map(int, data[4:4 + n]))
    INF = float('inf')

    def cut(pos):
        # cheapest way to cut the beads from pos to the end
        if pos == n:
            return 0
        best = INF
        for length in range(a, b + 1):
            end = pos + length
            if end > n:
                break
            counts = {}
            for x in c[pos:end]:
                counts[x] = counts.get(x, 0) + 1
            balanced = all(v % 2 == 0 for v in counts.values())
            rest = cut(end)
            if rest < INF:
                best = min(best, rest + (1 if balanced else p))
        return best

    ans = cut(0)
    print(ans if ans < INF else -1)

sys.setrecursionlimit(1000000)
threading.stack_size(512 * 1024 * 1024)
t = threading.Thread(target=main)
t.start()
t.join()
