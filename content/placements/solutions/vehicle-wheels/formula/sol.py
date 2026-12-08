V, W = map(int, input().split())

# If every vehicle had 2 wheels there would be 2V wheels.
# Each four-wheeler adds 2 more, so four = (W - 2V) / 2.
if W % 2 == 1 or W < 2 * V or W > 4 * V:
    print('INVALID')                 # odd wheels, too few, or too many
else:
    four = (W - 2 * V) // 2
    print(V - four, four)
