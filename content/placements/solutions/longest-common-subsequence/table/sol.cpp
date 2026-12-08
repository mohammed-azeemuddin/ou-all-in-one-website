#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int n = a.size(), m = b.size();
    // dp[i][j] = LCS of the first i characters of a and the first j characters of b
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;   // match: extend
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);            // drop a character
        }
    cout << dp[n][m] << "\n";
    return 0;
}
