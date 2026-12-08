#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
int n, ca, cb, d;
vector<int> w, pre;
vector<vector<int>> memo;    // memo[i][a] = answer of go(i, a), or -1

long long go(int i, int a) {
    // Containers 0..i-1 are loaded: ship A has a, ship B has the rest.
    int b = pre[i] - a;
    if (a > ca || b > cb) return 0;      // loads only grow, so this can never be fixed
    if (i == n) return abs(a - b) < d ? 1 : 0;
    if (memo[i][a] == -1)
        // Container i goes on ship A, or on ship B.
        memo[i][a] = (go(i + 1, a + w[i]) + go(i + 1, a)) % MOD;
    return memo[i][a];
}

int main() {
    cin >> n;
    w.resize(n);
    pre.assign(n + 1, 0);
    for (int i = 0; i < n; i++) {
        cin >> w[i];
        pre[i + 1] = pre[i] + w[i];
    }
    cin >> ca >> cb >> d;
    memo.assign(n + 1, vector<int>(min(ca, pre[n]) + 1, -1));   // a never passes CA or tot
    cout << go(0, 0) << "\n";
    return 0;
}
