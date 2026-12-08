#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> liters(n);
    for (auto &l : liters) cin >> l;
    long long s, a, b;
    cin >> s >> a >> b;

    long long total = 0;
    for (long long l : liters) {
        long long best = l * a;
        // try every number of buckets k, up to just enough buckets to cover l alone
        for (long long k = 0; k <= (l + s - 1) / s; k++) {
            long long cost = k * b + max(0LL, l - k * s) * a;
            best = min(best, cost);
        }
        total += best;
    }
    cout << total << "\n";
    return 0;
}
