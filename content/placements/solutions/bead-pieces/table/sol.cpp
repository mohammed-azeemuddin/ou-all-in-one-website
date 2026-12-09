#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, a, b;
    long long p;
    cin >> n >> a >> b >> p;
    vector<int> c(n);
    for (auto &x : c) cin >> x;
    const long long INF = LLONG_MAX / 4;
    // mask[j]: bit x is set if colour x appeared an odd number of times in the first j beads
    vector<int> mask(n + 1, 0);
    for (int i = 0; i < n; i++) mask[i + 1] = mask[i] ^ (1 << c[i]);

    vector<long long> dp(n + 1, INF);   // dp[j] = cheapest way to cut the first j beads
    dp[0] = 0;
    for (int j = a; j <= n; j++) {
        long long best = INF;
        for (int len = a; len <= b && len <= j; len++) {
            long long prev = dp[j - len];
            if (prev >= INF) continue;
            // equal masks at both ends = balanced piece
            best = min(best, prev + (mask[j] == mask[j - len] ? 1 : p));
        }
        dp[j] = best;
    }
    cout << (dp[n] < INF ? dp[n] : -1) << endl;
    return 0;
}
