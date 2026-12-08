#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> rating(n);
    vector<int> topic(n);
    for (int i = 0; i < n; i++) cin >> rating[i] >> topic[i];
    int k, q;
    cin >> k >> q;

    // Try every group of speakers. chosen[] counts up like a binary odometer.
    vector<bool> chosen(n, false);
    long long best = 0;
    while (true) {
        int count = 0;
        long long total = 0;
        map<int, int> used;      // topic -> speakers chosen with it
        bool ok = true;
        for (int i = 0; i < n; i++) {
            if (chosen[i]) {
                count++;
                total += rating[i];
                if (++used[topic[i]] > q) ok = false;
            }
        }
        if (ok && count <= k) best = max(best, total);
        // Move to the next group.
        int i = n - 1;
        while (i >= 0 && chosen[i]) chosen[i--] = false;
        if (i < 0) break;        // tried every group
        chosen[i] = true;
    }
    cout << best << "\n";
    return 0;
}
