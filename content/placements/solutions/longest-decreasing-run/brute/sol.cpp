#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int best = 1;
    for (int i = 0; i < n; i++) {                    // start a run at i
        int j = i;
        while (j + 1 < n && a[j + 1] < a[j]) j++;    // extend while it keeps dropping
        best = max(best, j - i + 1);
    }
    cout << best << "\n";
    return 0;
}
