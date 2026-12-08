#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
int n, ca, cb, d;
vector<int> w;

long long go(int i, int a, int b) {
    // Containers 0..i-1 are loaded: ship A has a, ship B has b.
    if (i == n) return (a <= ca && b <= cb && abs(a - b) < d) ? 1 : 0;
    // Container i goes on ship A, or on ship B.
    return (go(i + 1, a + w[i], b) + go(i + 1, a, b + w[i])) % MOD;
}

int main() {
    cin >> n;
    w.resize(n);
    for (int i = 0; i < n; i++) cin >> w[i];
    cin >> ca >> cb >> d;
    cout << go(0, 0, 0) << "\n";
    return 0;
}
