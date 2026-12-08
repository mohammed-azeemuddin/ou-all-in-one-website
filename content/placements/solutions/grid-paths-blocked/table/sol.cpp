#include <bits/stdc++.h>
using namespace std;

int main() {
    const long long MOD = 1000000007;
    int R, C;
    cin >> R >> C;
    vector<string> grid(R);
    for (auto &row : grid) cin >> row;

    // w[r][c] = paths to cell (r, c), 1-based; row 0 and column 0 are zeros so edges need no special case.
    vector<vector<long long>> w(R + 1, vector<long long>(C + 1, 0));
    for (int r = 1; r <= R; r++) {
        for (int c = 1; c <= C; c++) {
            if (grid[r - 1][c - 1] == '#') continue;          // blocked: stays 0
            if (r == 1 && c == 1) w[r][c] = 1;                // the start
            else w[r][c] = (w[r - 1][c] + w[r][c - 1] + w[r - 1][c - 1]) % MOD;
        }
    }
    cout << w[R][C] << "\n";
    return 0;
}
