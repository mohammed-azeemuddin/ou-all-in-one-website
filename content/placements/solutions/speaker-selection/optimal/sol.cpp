#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<long long, int>> speakers(n);   // (rating, topic)
    for (int i = 0; i < n; i++) cin >> speakers[i].first >> speakers[i].second;
    int k, q;
    cin >> k >> q;

    // Best ratings first.
    sort(speakers.rbegin(), speakers.rend());

    map<int, int> used;      // topic -> how many speakers already chosen with it
    long long total = 0;
    int chosen = 0;
    for (auto& s : speakers) {
        if (chosen == k) break;              // no seats left
        if (used[s.second] < q) {            // this topic still has room
            used[s.second]++;
            total += s.first;
            chosen++;
        }
    }
    cout << total << "\n";
    return 0;
}
