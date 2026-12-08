import sys

data = sys.stdin.read().split()
h = int(data[0])
board = list(map(int, data[1:1 + h]))
leave = list(map(int, data[1 + h:1 + 2 * h]))

peak = 0
for hour in range(h):
    # Guests after this hour = all boarders so far - all leavers so far.
    on_board = sum(board[:hour + 1]) - sum(leave[:hour + 1])
    peak = max(peak, on_board)
print(peak)
