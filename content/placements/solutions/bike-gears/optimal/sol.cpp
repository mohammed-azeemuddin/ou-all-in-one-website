#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, G;
    long long s;
    cin >> n >> G >> s;
    vector<long long> slope(n), length(n);
    for (int i = 0; i < n; i++) cin >> slope[i] >> length[i];

    // dp[h] = cheapest cost of the segments so far, finishing the last one in gear h
    vector<long long> dp(G + 1, 0);
    for (int h = 1; h <= G; h++) dp[h] = llabs(slope[0] - h) * length[0];
    for (int i = 1; i < n; i++) {
        vector<long long> start = dp;   // start[h] = cheapest way to begin segment i in gear h
        long long carry = start[1];     // sweep up: the best start so far, carried one gear higher
        for (int h = 2; h <= G; h++) {
            carry += s;
            if (start[h] < carry) carry = start[h];
            else start[h] = carry;
        }
        carry = start[G];               // sweep down: the same, carried one gear lower
        for (int h = G - 1; h >= 1; h--) {
            carry += s;
            if (start[h] < carry) carry = start[h];
            else start[h] = carry;
        }
        for (int h = 1; h <= G; h++) dp[h] = start[h] + llabs(slope[i] - h) * length[i];
    }
    cout << *min_element(dp.begin() + 1, dp.end()) << "\n";
    return 0;
}
