#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto &x : a) cin >> x;

    // Every XOR of numbers below 2^b is also below 2^b, so size the table to the largest number.
    int size = 1;
    while (size <= *max_element(a.begin(), a.end())) size *= 2;

    const int INF = n + 1;
    vector<int> fewest(size, INF);   // fewest[v] = fewest numbers whose XOR is v
    fewest[0] = 0;                   // choosing nothing gives 0
    for (int x : a) {
        // 0/1 knapsack: build the new row from the old one so x is used at most once.
        vector<int> old = fewest;
        for (int v = 0; v < size; v++)
            fewest[v ^ x] = min(fewest[v ^ x], old[v] + 1);
    }

    int answer = 0;
    for (int v = 0; v < size; v++)
        if (fewest[v] <= n / 2) answer = v;
    cout << answer << "\n";
    return 0;
}
