#include <bits/stdc++.h>
using namespace std;

int bitLength(long long x) {
    int g = 0;
    while (x > 0) { g++; x >>= 1; }
    return g;
}

int main() {
    int n;
    cin >> n;
    // Two neighbours pass the rule exactly when the next one has a higher highest bit.
    // level[g] = longest chain so far that ends with a number of bit length g (0 for the value 0).
    vector<int> level(32, 0);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        int g = bitLength(x);
        int here = 1;
        for (int h = 0; h < g; h++) here = max(here, level[h] + 1);
        level[g] = max(level[g], here);
    }
    cout << *max_element(level.begin(), level.end()) << "\n";
    return 0;
}
