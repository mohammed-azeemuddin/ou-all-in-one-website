#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, amount;
    cin >> n;
    vector<int> coins(n);
    for (auto &c : coins) cin >> c;
    cin >> amount;
    const int INF = 1e9;                    // means "cannot be made"
    vector<int> dp(amount + 1, INF);        // dp[x] = fewest coins that make exactly x
    dp[0] = 0;
    for (int x = 1; x <= amount; x++)
        for (int v : coins)
            if (v <= x && dp[x - v] + 1 < dp[x])
                dp[x] = dp[x - v] + 1;      // make x - v, then add one coin v
    cout << (dp[amount] < INF ? dp[amount] : -1) << "\n";
    return 0;
}
