#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    int m, k;
    cin >> n >> m >> k;
    vector<long long> p(m + 2);
    for (int i = 1; i <= m; i++) cin >> p[i];
    if (k >= m) {
        cout << n << "\n";          // cancel everything
        return 0;
    }
    // Sort the days and add walls at day 0 and day n + 1.
    p[0] = 0;
    p[m + 1] = n + 1;
    sort(p.begin() + 1, p.begin() + m + 1);

    long long best = 0;
    for (int i = 0; i + k + 1 < m + 2; i++)
        // Cancel the k appointments between p[i] and p[i + k + 1].
        best = max(best, p[i + k + 1] - p[i] - 1);
    cout << best << "\n";
    return 0;
}
