#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    vector<long long> out(n, -1);            // the last element stays -1
    for (int i = 0; i + 1 < n; i++) {
        long long best = a[i + 1];
        for (int j = i + 2; j < n; j++)      // scan every element to the right
            best = max(best, a[j]);
        out[i] = best;
    }
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
