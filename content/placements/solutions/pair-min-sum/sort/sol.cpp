#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    sort(a.begin(), a.end());
    long long total = 0;
    for (int i = 0; i < n; i += 2) total += a[i];   // pairs (a[0], a[1]), (a[2], a[3]), ...: take the smaller
    cout << total << "\n";
    return 0;
}
