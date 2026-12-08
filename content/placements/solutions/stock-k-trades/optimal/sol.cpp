#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<long long> price(n);
    for (auto &x : price) cin >> x;

    const long long NEG = -1e18;
    vector<long long> buy(k + 1, NEG);   // buy[j]: most money while holding a share in the j-th trade
    vector<long long> sell(k + 1, 0);    // sell[j]: most money after finishing j trades

    for (long long x : price) {
        for (int j = 1; j <= k; j++) {
            buy[j] = max(buy[j], sell[j - 1] - x);   // keep holding, or buy today
            sell[j] = max(sell[j], buy[j] + x);      // keep the old result, or sell today
        }
    }
    cout << sell[k] << "\n";
    return 0;
}
