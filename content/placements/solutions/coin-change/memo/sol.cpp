#include <bits/stdc++.h>
using namespace std;

const int INF = 1e9;
vector<int> coins;
vector<int> memo;                    // memo[x] = fewest(x), or -1 if not solved yet

// fewest coins that make exactly x (INF if it cannot be made)
int fewest(int x) {
    if (x == 0) return 0;
    if (memo[x] != -1) return memo[x];          // already solved
    int best = INF;
    for (int v : coins)                         // try every coin as the last one
        if (v <= x) {
            int sub = fewest(x - v);
            if (sub != INF) best = min(best, sub + 1);
        }
    return memo[x] = best;                      // write it down
}

int main() {
    int n, amount;
    cin >> n;
    coins.resize(n);
    for (auto &c : coins) cin >> c;
    cin >> amount;
    memo.assign(amount + 1, -1);
    int ans = fewest(amount);
    cout << (ans == INF ? -1 : ans) << "\n";
    return 0;
}
