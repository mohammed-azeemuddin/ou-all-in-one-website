import sys

data = sys.stdin.read().split()
h = int(data[0])
board = list(map(int, data[1:1 + h]))
leave = list(map(int, data[1 + h:1 + 2 * h]))

on_board = peak = 0             # the ship starts empty
for hour in range(h):
    on_board += board[hour] - leave[hour]
    peak = max(peak, on_board)
print(peak)
