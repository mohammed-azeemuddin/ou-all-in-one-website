#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, a, b;
    long long p;
    cin >> n >> a >> b >> p;
    vector<int> c(n);
    for (auto &x : c) cin >> x;
    const long long INF = LLONG_MAX / 4;
    vector<int> mask(n + 1, 0);
    for (int i = 0; i < n; i++) mask[i + 1] = mask[i] ^ (1 << c[i]);

    vector<long long> dp(n + 1, INF);
    dp[0] = 0;
    deque<int> anyq;                          // window indices, dp increasing: front = cheapest
    unordered_map<int, deque<int>> byMask;    // mask -> window indices with that mask
    for (int j = a; j <= n; j++) {
        int i = j - a;                        // index i just entered the window [j - b, j - a]
        if (dp[i] < INF) {
            while (!anyq.empty() && dp[anyq.back()] >= dp[i]) anyq.pop_back();
            anyq.push_back(i);
            deque<int> &q = byMask[mask[i]];
            while (!q.empty() && dp[q.back()] >= dp[i]) q.pop_back();
            q.push_back(i);
        }
        while (!anyq.empty() && anyq.front() < j - b) anyq.pop_front();   // left the window
        long long best = INF;
        if (!anyq.empty()) best = dp[anyq.front()] + p;                   // any piece costs at most P
        auto it = byMask.find(mask[j]);
        if (it != byMask.end()) {
            deque<int> &q = it->second;
            while (!q.empty() && q.front() < j - b) q.pop_front();
            if (!q.empty()) best = min(best, dp[q.front()] + 1);          // equal masks: balanced
        }
        dp[j] = best;
    }
    cout << (dp[n] < INF ? dp[n] : -1) << endl;
    return 0;
}
