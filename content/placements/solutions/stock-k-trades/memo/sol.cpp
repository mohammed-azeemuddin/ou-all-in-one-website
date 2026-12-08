#include <bits/stdc++.h>
using namespace std;

const long long UNKNOWN = LLONG_MIN;
int n, k;
vector<int> price;
vector<vector<array<long long, 2>>> memo;   // memo[i][j][holding]

// Most extra money from day i on, with j trades left (a trade is counted when we buy).
long long best(int i, int j, int holding) {
    if (i == n || (j == 0 && !holding)) return 0;
    long long &res = memo[i][j][holding];
    if (res != UNKNOWN) return res;
    long long wait = best(i + 1, j, holding);
    long long act;
    if (holding) act = price[i] + best(i + 1, j, 0);       // sell today
    else act = -price[i] + best(i + 1, j - 1, 1);          // buy today
    return res = max(wait, act);
}

int main() {
    cin >> n >> k;
    price.resize(n);
    for (auto &x : price) cin >> x;
    memo.assign(n, vector<array<long long, 2>>(k + 1, {UNKNOWN, UNKNOWN}));
    cout << best(0, k, 0) << "\n";
    return 0;
}
