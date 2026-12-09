#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<long long> b(n);
    for (auto &x : b) cin >> x;
    const long long INF = LLONG_MAX / 4;
    // cost[i][j] = cost of the segment that starts with keyframe i and covers frames i..j-1
    vector<vector<long long>> cost(n + 1, vector<long long>(n + 1, 0));
    for (int i = 0; i < n; i++) {
        long long s = 0;
        for (int j = i + 1; j <= n; j++) {
            s += llabs(b[j - 1] - b[i]);
            cost[i][j] = s;
        }
    }
    // dp[a][j] = cheapest cover of the first j frames with exactly a keyframes
    vector<vector<long long>> dp(k + 1, vector<long long>(n + 1, INF));
    dp[0][0] = 0;
    for (int a = 1; a <= k; a++)
        for (int j = a; j <= n; j++)
            for (int i = a - 1; i < j; i++)
                dp[a][j] = min(dp[a][j], dp[a - 1][i] + cost[i][j]);
    cout << dp[k][n] << endl;
    return 0;
}
