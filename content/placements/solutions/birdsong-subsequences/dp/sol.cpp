#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    int m, g;
    cin >> s >> m >> g;
    int n = s.size();
    const long long MOD = 1000000007LL;

    // ways[i] = ways to record j notes so that the last one is note i (j = 1 at first)
    vector<long long> ways(n, 1);
    for (int step = 1; step < m; step++) {
        vector<long long> nxt(n, 0);
        for (int i = 0; i < n; i++) {
            long long total = 0;
            for (int p = max(0, i - g - 1); p < i; p++)   // every allowed previous note
                if (s[p] != s[i]) total = (total + ways[p]) % MOD;
            nxt[i] = total;
        }
        ways = nxt;
    }
    long long total = 0;
    for (long long w : ways) total = (total + w) % MOD;
    cout << total << "\n";
    return 0;
}
