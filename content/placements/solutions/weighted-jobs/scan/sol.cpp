#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<array<long long, 3>> jobs(n);   // (end, start, profit), sorted by end
    for (auto &jb : jobs) cin >> jb[1] >> jb[0] >> jb[2];
    sort(jobs.begin(), jobs.end());

    // best[i] = largest profit using only the first i jobs.
    vector<long long> best(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long start = jobs[i - 1][1], profit = jobs[i - 1][2];
        int j = i - 1;
        while (j > 0 && jobs[j - 1][0] > start) j--;   // walk back past jobs that end after this one starts
        best[i] = max(best[i - 1], profit + best[j]);  // skip it, or take it after the first j jobs
    }
    cout << best[n] << "\n";
    return 0;
}
