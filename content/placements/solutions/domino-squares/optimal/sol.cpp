#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    const long long MOD = 1000000007LL;

    // dp[cov][sq]: ways to fill the columns so far, where
    //   cov = rows of the current column already covered by a horizontal domino (bit 0 = top, bit 1 = bottom)
    //   sq  = rows of the previous column that hold a 1 x 1 square
    long long dp[4][4] = {};
    dp[0][0] = 1;

    for (int col = 0; col < n; col++) {
        long long nd[4][4] = {};
        for (int cov = 0; cov < 4; cov++)
            for (int sq = 0; sq < 4; sq++) {
                long long w = dp[cov][sq];
                if (w == 0) continue;
                for (int out = 0; out < 4; out++) {      // rows that start a horizontal domino here
                    if (out & cov) continue;             // that cell is already covered
                    if (out && col == n - 1) continue;   // a domino cannot stick out of the board
                    int rest = 3 & ~cov & ~out;          // cells still empty in this column
                    if (rest == 3)                       // both empty: one vertical domino (two squares would touch)
                        nd[out][0] = (nd[out][0] + w) % MOD;
                    else if ((rest & sq) == 0)           // fill with squares, none beside a square on the left
                        nd[out][rest] = (nd[out][rest] + w) % MOD;
                }
            }
        memcpy(dp, nd, sizeof dp);
    }

    long long ans = 0;
    for (int sq = 0; sq < 4; sq++) ans = (ans + dp[0][sq]) % MOD;
    cout << ans << "\n";
    return 0;
}
