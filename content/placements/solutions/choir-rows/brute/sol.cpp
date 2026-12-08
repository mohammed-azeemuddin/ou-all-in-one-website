#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, w;
    long long g;
    cin >> n >> w >> g;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    sort(h.begin(), h.end());

    // Try every group of students. chosen[] counts up like a binary odometer.
    vector<bool> chosen(n, false);
    int best = 0;
    while (true) {
        vector<long long> group;                     // already sorted
        for (int i = 0; i < n; i++)
            if (chosen[i]) group.push_back(h[i]);
        int m = group.size();
        if (m > 0 && m % w == 0) {
            // The rows must be the sorted group cut into pieces of w.
            bool ok = true;
            for (int start = w; start < m; start += w)
                if (group[start] < group[start - 1] + g) { ok = false; break; }
            if (ok) best = max(best, m / w);
        }
        // Move to the next group.
        int i = n - 1;
        while (i >= 0 && chosen[i]) chosen[i--] = false;
        if (i < 0) break;        // tried every group
        chosen[i] = true;
    }
    cout << best << "\n";
    return 0;
}
