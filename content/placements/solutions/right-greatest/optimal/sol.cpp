#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n), out(n);
    for (auto &x : a) cin >> x;
    long long best = -1;                     // greatest element seen so far, walking from the right
    for (int i = n - 1; i >= 0; i--) {
        out[i] = best;                       // everything on the right of i has been seen
        best = max(best, a[i]);
    }
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
