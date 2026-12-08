#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    long long best = a[0];
    // Try every start. Extending the end one step at a time keeps a running sum.
    for (int start = 0; start < n; start++) {
        long long total = 0;
        for (int end = start; end < n; end++) {
            total += a[end];
            best = max(best, total);
        }
    }
    cout << best << "\n";
    return 0;
}
