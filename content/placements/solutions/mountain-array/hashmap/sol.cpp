#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Count how many elements suggest each base.
    unordered_map<long long, int> count;
    count.reserve(2 * n);
    int best = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        long long b = x - min(i, n - 1 - i);   // the base element i suggests
        best = max(best, ++count[b]);
    }
    cout << n - best << "\n";
    return 0;
}
