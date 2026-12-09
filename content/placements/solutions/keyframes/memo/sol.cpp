#include <bits/stdc++.h>
using namespace std;

const long long INF = LLONG_MAX / 4;
int n, k;
vector<long long> b;
vector<vector<long long>> cost, memo;    // memo[used][j], -1 = not solved yet

// cheapest cover of the first j frames with exactly `used` keyframes
long long f(int used, int j) {
    if (used == 0) return j == 0 ? 0 : INF;
    if (j < used) return INF;
    if (memo[used][j] != -1) return memo[used][j];
    long long best = INF;
    for (int i = used - 1; i < j; i++)   // the last segment starts at frame i
        best = min(best, f(used - 1, i) + cost[i][j]);
    return memo[used][j] = best;
}

int main() {
    cin >> n >> k;
    b.resize(n);
    for (auto &x : b) cin >> x;
    // cost[i][j] = cost of the segment that starts with keyframe i and covers frames i..j-1
    cost.assign(n + 1, vector<long long>(n + 1, 0));
    for (int i = 0; i < n; i++) {
        long long s = 0;
        for (int j = i + 1; j <= n; j++) {
            s += llabs(b[j - 1] - b[i]);
            cost[i][j] = s;
        }
    }
    memo.assign(k + 1, vector<long long>(n + 1, -1));
    cout << f(k, n) << endl;
    return 0;
}
