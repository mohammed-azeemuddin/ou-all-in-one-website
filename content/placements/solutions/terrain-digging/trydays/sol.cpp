#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> h;

bool enough(int t) {
    // In t days a segment can drop by anything from 0 to 2^t - 1.
    long long cap = (1LL << t) - 1;
    long long cur = h[0];                    // keep the first segment as it is
    for (int i = 1; i < n; i++) {
        long long nw = min(h[i], cur - 1);   // as high as possible, but below the previous one
        if (h[i] - nw > cap) return false;
        cur = nw;
    }
    return true;
}

int main() {
    cin >> n;
    h.resize(n);
    for (auto& x : h) cin >> x;
    int days = 0;
    while (!enough(days)) days++;
    cout << days << "\n";
    return 0;
}
