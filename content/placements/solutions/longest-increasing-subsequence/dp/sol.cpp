#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    vector<int> dp(n, 1);          // dp[i] = longest increasing subsequence that ends at a[i]
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++)
            if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);   // put a[i] after the one ending at a[j]
    cout << *max_element(dp.begin(), dp.end()) << "\n";
    return 0;
}
