#include <bits/stdc++.h>
using namespace std;

vector<long long> a;

// Largest subarray sum inside a[lo..hi].
long long bestIn(int lo, int hi) {
    if (lo == hi) return a[lo];
    int mid = (lo + hi) / 2;
    // Best sum that ends exactly at mid (grow to the left).
    long long total = 0, leftBest = a[mid];
    for (int i = mid; i >= lo; i--) { total += a[i]; leftBest = max(leftBest, total); }
    // Best sum that starts exactly at mid + 1 (grow to the right).
    total = 0;
    long long rightBest = a[mid + 1];
    for (int i = mid + 1; i <= hi; i++) { total += a[i]; rightBest = max(rightBest, total); }
    long long crossing = leftBest + rightBest;
    return max({bestIn(lo, mid), bestIn(mid + 1, hi), crossing});
}

int main() {
    int n;
    cin >> n;
    a.resize(n);
    for (auto &x : a) cin >> x;
    cout << bestIn(0, n - 1) << "\n";
    return 0;
}
