#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    string s;
    long long x, y;
    cin >> n >> s >> x >> y;

    vector<long long> f(n + 2, 0);                     // f[pos] = cheapest way from pos to the far bank; f[n + 1] = 0
    for (int pos = n; pos >= 0; pos--) {               // fill from the far bank back to the start
        long long best = LLONG_MAX;
        for (int step = 1; step <= 2; step++) {
            long long price = (step == 1) ? x : y;
            int land = pos + step;
            if (land > n + 1) continue;                    // cannot jump past the far bank
            if (land <= n && s[land - 1] == '1') land--;   // loose stone: slip back one place
            if (land <= pos) continue;                     // went nowhere
            best = min(best, price + f[land]);
        }
        f[pos] = best;
    }
    cout << f[0] << "\n";
    return 0;
}
