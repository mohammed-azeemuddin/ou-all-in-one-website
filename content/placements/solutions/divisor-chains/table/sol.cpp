#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    const long long MOD = 1000000007;
    vector<long long> ways(n + 1, 1);       // ways[v]: arrays of length 1 ending in v
    ways[0] = 0;
    for (int step = 1; step < k; step++) {  // add one more element, k - 1 times
        vector<long long> next(n + 1, 0);
        for (int v = 1; v <= n; v++) {
            if (ways[v] == 0) continue;
            for (int m = v; m <= n; m += v)  // an array ending in v can continue with any multiple
                next[m] = (next[m] + ways[v]) % MOD;
        }
        ways = next;
    }
    long long answer = 0;
    for (int v = 1; v <= n; v++) answer = (answer + ways[v]) % MOD;
    cout << answer << "\n";
    return 0;
}
