import sys
sys.setrecursionlimit(10000)

a = input().strip()
b = input().strip()

def lcs(i, j):
    # LCS of a[i:] and b[j:]
    if i == len(a) or j == len(b):
        return 0                             # one string is used up
    if a[i] == b[j]:
        return 1 + lcs(i + 1, j + 1)         # take this matching character
    return max(lcs(i + 1, j), lcs(i, j + 1)) # skip a character from a, or from b

print(lcs(0, 0))
