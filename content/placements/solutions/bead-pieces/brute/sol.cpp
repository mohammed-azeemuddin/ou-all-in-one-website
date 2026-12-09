#include <bits/stdc++.h>
using namespace std;

const long long INF = LLONG_MAX / 4;
int n, a, b;
long long p;
vector<int> c;

// cheapest way to cut the beads from pos to the end
long long cut(int pos) {
    if (pos == n) return 0;
    long long best = INF;
    for (int len = a; len <= b && pos + len <= n; len++) {
        int cnt[32] = {0};
        for (int i = pos; i < pos + len; i++) cnt[c[i]]++;
        bool balanced = true;
        for (int x = 0; x < 32; x++) if (cnt[x] % 2) balanced = false;
        long long rest = cut(pos + len);
        if (rest < INF) best = min(best, rest + (balanced ? 1 : p));
    }
    return best;
}

int main() {
    cin >> n >> a >> b >> p;
    c.resize(n);
    for (auto &x : c) cin >> x;
    long long ans = cut(0);
    cout << (ans < INF ? ans : -1) << endl;
    return 0;
}
