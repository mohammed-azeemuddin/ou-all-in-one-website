#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    int m, g;
    cin >> s >> m >> g;
    int n = s.size();
    const long long MOD = 1000000007LL;
    vector<int> c(n);
    for (int i = 0; i < n; i++) c[i] = s[i] - 'a';

    // ways[i] = ways to record j notes so that the last one is note i (j = 1 at first)
    vector<long long> ways(n, 1);
    for (int step = 1; step < m; step++) {
        vector<long long> nxt(n, 0);
        long long window = 0;                  // sum of ways[p] for p in the allowed window
        long long letter[26] = {0};            // the same sum, split by the letter at p
        for (int i = 0; i < n; i++) {
            if (i >= 1) {                      // note i - 1 enters the window
                window = (window + ways[i - 1]) % MOD;
                letter[c[i - 1]] = (letter[c[i - 1]] + ways[i - 1]) % MOD;
            }
            int out = i - g - 2;               // this note is now too far back
            if (out >= 0) {
                window = (window - ways[out] + MOD) % MOD;
                letter[c[out]] = (letter[c[out]] - ways[out] + MOD) % MOD;
            }
            nxt[i] = (window - letter[c[i]] + MOD) % MOD;   // skip notes with the same letter
        }
        ways = nxt;
    }
    long long total = 0;
    for (long long w : ways) total = (total + w) % MOD;
    cout << total << "\n";
    return 0;
}
