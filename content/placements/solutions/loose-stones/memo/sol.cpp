#include <bits/stdc++.h>
using namespace std;

int n;
string s;
long long x, y;
vector<long long> memo;              // memo[pos] = answer for pos, once we know it

long long minCost(int pos) {
    if (pos == n + 1) return 0;
    if (memo[pos] != -1) return memo[pos];             // already solved
    long long best = LLONG_MAX;
    for (int step = 1; step <= 2; step++) {
        long long price = (step == 1) ? x : y;
        int land = pos + step;
        if (land > n + 1) continue;                    // cannot jump past the far bank
        if (land <= n && s[land - 1] == '1') land--;   // loose stone: slip back one place
        if (land <= pos) continue;                     // went nowhere
        best = min(best, price + minCost(land));
    }
    return memo[pos] = best;                           // write it down
}

int main() {
    cin >> n >> s >> x >> y;
    memo.assign(n + 2, -1);
    cout << minCost(0) << "\n";
    return 0;
}
