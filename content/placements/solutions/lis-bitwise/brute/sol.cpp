#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> a;

// x is the last number taken, y is the next one.
bool fits(long long x, long long y) {
    return x < y && (x & y) * 2 < (x | y);
}

// Longest chain we can still build from position i, when a[last] was taken last (-1 = nothing yet).
int longest(int i, int last) {
    if (i == n) return 0;
    int best = longest(i + 1, last);                       // skip a[i]
    if (last == -1 || fits(a[last], a[i]))
        best = max(best, 1 + longest(i + 1, i));           // take a[i]
    return best;
}

int main() {
    cin >> n;
    a.resize(n);
    for (auto &x : a) cin >> x;
    cout << longest(0, -1) << "\n";
    return 0;
}
