#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long k;
    cin >> k;
    k %= n;                     // N shifts bring the array back, so only K mod N matter

    // Each element at index i lands at index (i + k) mod n.
    vector<long long> result(n);
    for (int i = 0; i < n; i++) result[(i + k) % n] = a[i];
    for (int i = 0; i < n; i++) cout << result[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
