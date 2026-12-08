#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, G;
    long long s;
    cin >> n >> G >> s;
    vector<long long> slope(n), length(n);
    for (int i = 0; i < n; i++) cin >> slope[i] >> length[i];

    // dp[i][h] = cheapest cost of segments 0..i, riding segment i in gear h
    vector<vector<long long>> dp(n, vector<long long>(G + 1, 0));
    for (int h = 1; h <= G; h++) dp[0][h] = llabs(slope[0] - h) * length[0];   // no gear change before it
    for (int i = 1; i < n; i++)
        for (int h = 1; h <= G; h++) {
            long long best = LLONG_MAX;
            for (int g = 1; g <= G; g++)             // try every gear for the segment before
                best = min(best, dp[i - 1][g] + s * abs(g - h));
            dp[i][h] = llabs(slope[i] - h) * length[i] + best;
        }
    cout << *min_element(dp[n - 1].begin() + 1, dp[n - 1].end()) << "\n";
    return 0;
}
