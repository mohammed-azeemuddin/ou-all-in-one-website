#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    int m, k;
    cin >> n >> m >> k;
    // Sort the days and add walls at day 0 and day n + 1.
    vector<long long> p(m + 2);
    p[0] = 0;
    for (int i = 1; i <= m; i++) cin >> p[i];
    p[m + 1] = n + 1;
    sort(p.begin() + 1, p.begin() + m + 1);

    long long best = 0;
    int size = m + 2;
    for (int i = 0; i < size; i++)
        for (int j = i + 1; j < size; j++)
            // Everything strictly between p[i] and p[j] must be cancelled.
            if (j - i - 1 <= k) best = max(best, p[j] - p[i] - 1);
    cout << best << "\n";
    return 0;
}
