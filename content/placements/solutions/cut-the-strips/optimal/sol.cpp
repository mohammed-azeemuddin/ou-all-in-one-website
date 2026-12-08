#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, k, L;
    cin >> n >> k >> L;
    vector<long long> exact;        // strips that are an exact multiple of L: m pieces for m - 1 cuts
    long long pool = 0;             // cuts that give exactly one piece each
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x % L == 0) exact.push_back(x / L);
        else pool += x / L;
    }
    sort(exact.begin(), exact.end());

    long long total = 0, cuts = k;
    for (long long m : exact) {     // finish the cheapest exact strips first
        if (m - 1 <= cuts) {
            cuts -= m - 1;
            total += m;
        } else {
            pool += m - 1;          // cannot finish it, but its cuts still give one piece each
        }
    }
    cout << total + min(cuts, pool) << "\n";   // spend the cuts that are left
    return 0;
}
