#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    // Sort, then drop the repeats so every value appears once.
    sort(a.begin(), a.end());
    a.erase(unique(a.begin(), a.end()), a.end());

    // The second largest distinct value sits just before the last one.
    if (a.size() >= 2) cout << a[a.size() - 2] << "\n";
    else cout << -1 << "\n";
    return 0;
}
