#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k, r;
    cin >> n >> k >> r;
    vector<long long> cards(n);
    for (auto &x : cards) cin >> x;

    long long total = 0;
    for (int i = 0; i < k; i++) total += cards[i];       // start: all k cards from the left
    long long best = total;
    for (int right = 1; right <= min(r, k); right++) {
        total += cards[n - right] - cards[k - right];    // swap one left card for one right card
        best = max(best, total);
    }
    cout << best << "\n";
    return 0;
}
