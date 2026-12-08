#include <bits/stdc++.h>
using namespace std;

const int INF = 1e9;
vector<int> coins;

// fewest coins that make exactly x (INF if it cannot be made)
int fewest(int x) {
    if (x == 0) return 0;
    int best = INF;
    for (int v : coins)              // try every coin as the last one
        if (v <= x) {
            int sub = fewest(x - v);
            if (sub != INF) best = min(best, sub + 1);
        }
    return best;
}

int main() {
    int n, amount;
    cin >> n;
    coins.resize(n);
    for (auto &c : coins) cin >> c;
    cin >> amount;
    int ans = fewest(amount);
    cout << (ans == INF ? -1 : ans) << "\n";
    return 0;
}
