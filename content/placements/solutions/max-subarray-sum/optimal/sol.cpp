#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    // cur = best sum of a subarray that ends at the current index.
    long long cur = a[0], best = a[0];
    for (int i = 1; i < n; i++) {
        cur = max(a[i], cur + a[i]);   // start fresh at a[i], or extend the previous run
        best = max(best, cur);
    }
    cout << best << "\n";
    return 0;
}
