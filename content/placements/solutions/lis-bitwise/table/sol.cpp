#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    // best[i] = longest valid subsequence that ends at a[i]
    vector<int> best(n, 1);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++)
            if (a[j] < a[i] && (a[j] & a[i]) * 2 < (a[j] | a[i]))
                best[i] = max(best[i], best[j] + 1);
    cout << *max_element(best.begin(), best.end()) << "\n";
    return 0;
}
