#include <bits/stdc++.h>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    // Store the whole grid.
    vector<vector<int>> grid(r, vector<int>(c));
    for (auto &row : grid)
        for (auto &x : row) cin >> x;

    int best = 0, answer = -1;  // -1 stays if the grid has no 1s
    for (int i = 0; i < r; i++) {
        int ones = 0;
        for (int x : grid[i]) ones += x;
        if (ones > best) {      // strictly more, so ties keep the smaller row
            best = ones;
            answer = i + 1;
        }
    }
    cout << answer << "\n";
    return 0;
}
