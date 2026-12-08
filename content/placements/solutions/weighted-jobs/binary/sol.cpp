#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<array<long long, 3>> jobs(n);   // (end, start, profit), sorted by end
    for (auto &jb : jobs) cin >> jb[1] >> jb[0] >> jb[2];
    sort(jobs.begin(), jobs.end());
    vector<long long> ends(n);
    for (int i = 0; i < n; i++) ends[i] = jobs[i][0];

    // best[i] = largest profit using only the first i jobs.
    vector<long long> best(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long start = jobs[i - 1][1], profit = jobs[i - 1][2];
        // how many earlier jobs end at or before start
        int j = upper_bound(ends.begin(), ends.begin() + (i - 1), start) - ends.begin();
        best[i] = max(best[i - 1], profit + best[j]);  // skip it, or take it after the first j jobs
    }
    cout << best[n] << "\n";
    return 0;
}
