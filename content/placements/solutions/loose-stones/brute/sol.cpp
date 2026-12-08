#include <bits/stdc++.h>
using namespace std;

int n;
string s;
long long x, y;

// cheapest way to get from pos to the far bank, trying both jumps every time
long long minCost(int pos) {
    if (pos == n + 1) return 0;
    long long best = LLONG_MAX;
    for (int step = 1; step <= 2; step++) {
        long long price = (step == 1) ? x : y;
        int land = pos + step;
        if (land > n + 1) continue;                    // cannot jump past the far bank
        if (land <= n && s[land - 1] == '1') land--;   // loose stone: slip back one place
        if (land <= pos) continue;                     // went nowhere
        best = min(best, price + minCost(land));
    }
    return best;
}

int main() {
    cin >> n >> s >> x >> y;
    cout << minCost(0) << "\n";
    return 0;
}
