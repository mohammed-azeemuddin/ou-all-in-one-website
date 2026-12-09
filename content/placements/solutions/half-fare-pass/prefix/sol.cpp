#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long m, h, c;
    scanf("%d %lld %lld %lld", &n, &m, &h, &c);
    vector<long long> pay(n), fare(n);
    for (auto &v : pay) scanf("%lld", &v);
    for (auto &v : fare) scanf("%lld", &v);

    // full[i] = money after i days with no pass; half[i] = the same if every fare were halved.
    vector<long long> full(n + 1), half(n + 1);
    full[0] = half[0] = m;
    for (int i = 0; i < n; i++) {
        full[i + 1] = full[i] + pay[i] - h - fare[i];
        half[i + 1] = half[i] + pay[i] - h - (fare[i] + 1) / 2;
    }

    // ok[i] = money was never negative during the first i days without the pass.
    vector<char> ok(n + 1);
    ok[0] = m >= 0;
    for (int i = 1; i <= n; i++) ok[i] = ok[i - 1] && full[i] >= 0;

    // lowest[d] = the smallest half[j] for j >= d (a suffix minimum).
    const long long INF = LLONG_MAX / 4;
    vector<long long> lowest(n + 2, INF);
    for (int d = n; d >= 1; d--) lowest[d] = min(lowest[d + 1], half[d]);

    long long best = ok[n] ? full[n] : -1;  // never buying
    for (int d = 1; d <= n; d++) {          // buy on day d (1-based)
        if (!ok[d - 1]) break;
        long long shift = full[d - 1] - c - half[d - 1];
        if (lowest[d] + shift >= 0) best = max(best, shift + half[n]);
    }
    printf("%lld\n", best);
    return 0;
}
