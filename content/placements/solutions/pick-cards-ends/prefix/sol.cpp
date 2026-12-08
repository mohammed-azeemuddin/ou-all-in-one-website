#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k, r;
    cin >> n >> k >> r;
    vector<long long> cards(n), pre(n + 1, 0);    // pre[i] = sum of the first i cards
    for (auto &x : cards) cin >> x;
    for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + cards[i - 1];

    long long best = LLONG_MIN;
    for (int right = 0; right <= min(r, k); right++) {   // try every count of cards taken from the right
        int left = k - right;
        long long total = pre[left] + (pre[n] - pre[n - right]);
        best = max(best, total);
    }
    cout << best << "\n";
    return 0;
}
