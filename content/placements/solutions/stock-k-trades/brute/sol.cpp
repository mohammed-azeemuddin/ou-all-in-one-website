#include <bits/stdc++.h>
using namespace std;

int n, k;
vector<int> price;

// Most extra money from day i on, with j trades left (a trade is counted when we buy).
long long best(int i, int j, bool holding) {
    if (i == n || (j == 0 && !holding)) return 0;
    long long wait = best(i + 1, j, holding);
    long long act;
    if (holding) act = price[i] + best(i + 1, j, false);       // sell today
    else act = -price[i] + best(i + 1, j - 1, true);           // buy today
    return max(wait, act);
}

int main() {
    cin >> n >> k;
    price.resize(n);
    for (auto &x : price) cin >> x;
    cout << best(0, k, false) << "\n";
    return 0;
}
