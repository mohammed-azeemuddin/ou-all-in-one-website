#include <bits/stdc++.h>
using namespace std;

int main() {
    long long e;
    int n;
    cin >> e >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    vector<bool> used(n, false);
    int count = 0;
    for (int round = 0; round < n; round++) {
        // Find the most draining exercise we have not done yet.
        int best = -1;
        for (int i = 0; i < n; i++)
            if (!used[i] && (best == -1 || a[i] > a[best])) best = i;
        used[best] = true;
        // Do it up to twice, stopping as soon as we are tired.
        for (int t = 0; t < 2; t++) {
            e -= a[best];
            count++;
            if (e <= 0) { cout << count << endl; return 0; }
        }
    }
    cout << -1 << endl;    // every exercise twice was not enough
    return 0;
}
