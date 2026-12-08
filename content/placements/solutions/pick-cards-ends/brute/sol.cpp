#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k, r;
    cin >> n >> k >> r;
    vector<long long> cards(n);
    for (auto &x : cards) cin >> x;

    long long best = LLONG_MIN;
    for (int right = 0; right <= min(r, k); right++) {   // cards taken from the right
        int left = k - right;                            // the rest come from the left
        long long total = 0;
        for (int i = 0; i < left; i++) total += cards[i];       // add them up one by one
        for (int i = n - right; i < n; i++) total += cards[i];
        best = max(best, total);
    }
    cout << best << "\n";
    return 0;
}
