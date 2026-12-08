#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;

    // Lower each segment only as much as needed and remember the largest drop.
    long long need = 0, cur = h[0];
    for (int i = 1; i < n; i++) {
        long long nw = min(h[i], cur - 1);   // as high as possible, but below the previous one
        need = max(need, h[i] - nw);
        cur = nw;
    }

    // T days can make any drop from 0 to 2^T - 1.
    int days = 0;
    while ((1LL << days) - 1 < need) days++;
    cout << days << "\n";
    return 0;
}
