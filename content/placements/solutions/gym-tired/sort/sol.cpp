#include <bits/stdc++.h>
using namespace std;

int main() {
    long long e;
    int n;
    cin >> e >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    sort(a.rbegin(), a.rend());          // most draining exercise first

    int count = 0;
    for (long long x : a) {
        // Do each exercise twice before moving to the next one.
        for (int t = 0; t < 2; t++) {
            e -= x;
            count++;
            if (e <= 0) { cout << count << endl; return 0; }
        }
    }
    cout << -1 << endl;
    return 0;
}
