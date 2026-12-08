#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;

    // Try every allowed x and add up the XORs (the sum needs 64 bits).
    long long best = 0;
    for (long long x = 0; x <= k; x++) {
        long long total = 0;
        for (long long v : a) total += x ^ v;
        best = max(best, total);
    }
    cout << best << "\n";
    return 0;
}
