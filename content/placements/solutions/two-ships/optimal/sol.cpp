#include <bits/stdc++.h>
using namespace std;

int main() {
    const long long MOD = 1000000007LL;
    int n;
    cin >> n;
    vector<int> w(n);
    int tot = 0;
    for (int i = 0; i < n; i++) {
        cin >> w[i];
        tot += w[i];
    }
    int ca, cb, d;
    cin >> ca >> cb >> d;

    // ways[a] = number of ways to load the containers seen so far with ship A carrying a.
    int top = min(ca, tot);
    vector<long long> ways(top + 1, 0);
    ways[0] = 1;
    for (int x : w) {
        // Go from high to low so each container is used only once.
        for (int a = top; a >= x; a--)
            ways[a] = (ways[a] + ways[a - x]) % MOD;   // put x on ship A
        // leaving ways[a] as it was means x goes on ship B
    }

    // Ship B carries tot - a. Check B's capacity and the difference.
    long long ans = 0;
    for (int a = 0; a <= top; a++) {
        int b = tot - a;
        if (b <= cb && abs(a - b) < d) ans = (ans + ways[a]) % MOD;
    }
    cout << ans << "\n";
    return 0;
}
