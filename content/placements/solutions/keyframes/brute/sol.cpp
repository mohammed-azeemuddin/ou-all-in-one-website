#include <bits/stdc++.h>
using namespace std;

int n, k;
vector<long long> b;
vector<bool> chosen;
long long best = LLONG_MAX;

// Decide frame t onwards; left = keyframes still to pick.
void go(int t, int left) {
    if (left > n - t) return;            // not enough frames remain
    if (t == n) {
        long long total = 0;
        int key = 0;                     // the most recent keyframe
        for (int i = 0; i < n; i++) {
            if (chosen[i]) key = i;
            else total += llabs(b[i] - b[key]);
        }
        best = min(best, total);
        return;
    }
    if (left > 0) {
        chosen[t] = true;                // make frame t a keyframe
        go(t + 1, left - 1);
        chosen[t] = false;
    }
    // or leave it as an ordinary frame
    if (left <= n - t - 1) go(t + 1, left);
}

int main() {
    cin >> n >> k;
    b.resize(n);
    chosen.assign(n, false);
    for (auto &x : b) cin >> x;
    chosen[0] = true;                    // frame 0 is always a keyframe
    go(1, k - 1);
    cout << best << endl;
    return 0;
}
