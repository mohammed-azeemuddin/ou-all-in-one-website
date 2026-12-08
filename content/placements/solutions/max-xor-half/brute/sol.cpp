#include <bits/stdc++.h>
using namespace std;

int n, half;
vector<int> a;

// Largest XOR we can finish with, deciding numbers i, i+1, ... with `taken` already chosen.
int bestFrom(int i, int taken, int x) {
    if (i == n) return x;
    int best = bestFrom(i + 1, taken, x);                            // skip a[i]
    if (taken < half) best = max(best, bestFrom(i + 1, taken + 1, x ^ a[i]));  // take a[i]
    return best;
}

int main() {
    cin >> n;
    a.resize(n);
    for (auto &x : a) cin >> x;
    half = n / 2;
    cout << bestFrom(0, 0, 0) << "\n";
    return 0;
}
