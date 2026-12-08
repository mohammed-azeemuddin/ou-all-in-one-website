#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long L;
    cin >> n >> L;
    vector<long long> s(n), w(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    for (int i = 0; i < n; i++) cin >> w[i];

    // Try every pair of different photographs.
    long long best = -1;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (w[i] + w[j] <= L)                // both fit in the frame
                best = max(best, s[i] + s[j]);
    cout << best << "\n";
    return 0;
}
