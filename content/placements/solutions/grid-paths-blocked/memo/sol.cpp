#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
int R, C;
vector<string> grid;
vector<vector<long long>> memo;   // -1 means not worked out yet

// Paths from the top-left cell to (r, c).
long long ways(int r, int c) {
    if (r < 0 || c < 0 || grid[r][c] == '#') return 0;
    if (r == 0 && c == 0) return 1;
    if (memo[r][c] == -1)
        // The last step came from above, from the left, or diagonally from up-left.
        memo[r][c] = (ways(r - 1, c) + ways(r, c - 1) + ways(r - 1, c - 1)) % MOD;
    return memo[r][c];
}

int main() {
    cin >> R >> C;
    grid.resize(R);
    for (auto &row : grid) cin >> row;
    memo.assign(R, vector<long long>(C, -1));
    cout << ways(R - 1, C - 1) << "\n";
    return 0;
}
