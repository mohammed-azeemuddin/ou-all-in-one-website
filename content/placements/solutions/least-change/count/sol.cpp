#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long c;
    cin >> n >> c;
    // cnt[r] = how many stalls have price % 5 == r (r = 1..4).
    long long cnt[5] = {0, 0, 0, 0, 0};
    for (int i = 0; i < n; i++) {
        int p;
        cin >> p;
        cnt[p % 5]++;
    }
    long long shortBy = -c;                                // coins missing if every stall is paid exactly
    for (int r = 1; r <= 4; r++) shortBy += r * cnt[r];
    long long k = max(0LL, (shortBy + 4) / 5);             // stalls that must be paid with notes only
    // Take stalls with remainder 4 first (1 coin back), then 3, 2, 1.
    long long change = 0;
    for (int r = 4; r >= 1; r--) {
        long long take = min(k, cnt[r]);
        change += take * (5 - r);
        k -= take;
    }
    cout << change << endl;
    return 0;
}
