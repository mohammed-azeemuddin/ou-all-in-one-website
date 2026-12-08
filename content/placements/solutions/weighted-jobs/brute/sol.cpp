#include <bits/stdc++.h>
using namespace std;

int n;
vector<array<long long, 3>> jobs;   // (start, end, profit), sorted by start

// Largest profit using only jobs i, i + 1, ... (sorted by start).
long long best(int i) {
    if (i == n) return 0;
    int nxt = i + 1;
    while (nxt < n && jobs[nxt][0] < jobs[i][1]) nxt++;   // first job that starts at or after this one ends
    return max(best(i + 1), jobs[i][2] + best(nxt));      // skip it, or take it
}

int main() {
    cin >> n;
    jobs.resize(n);
    for (auto &jb : jobs) cin >> jb[0] >> jb[1] >> jb[2];
    sort(jobs.begin(), jobs.end());
    cout << best(0) << "\n";
    return 0;
}
