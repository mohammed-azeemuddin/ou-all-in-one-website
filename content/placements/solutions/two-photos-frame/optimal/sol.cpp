#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long L;
    cin >> n >> L;
    vector<long long> s(n), w(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    for (int i = 0; i < n; i++) cin >> w[i];

    // Sort photos by width, narrowest first.
    vector<pair<long long, long long>> photos(n);   // (width, score)
    for (int i = 0; i < n; i++) photos[i] = {w[i], s[i]};
    sort(photos.begin(), photos.end());
    vector<long long> widths(n);
    for (int i = 0; i < n; i++) widths[i] = photos[i].first;

    long long best = -1;
    vector<long long> pre(n);    // pre[j] = best score among photos 0..j
    for (int j = 0; j < n; j++) {
        long long wj = photos[j].first, sj = photos[j].second;
        // Partners are earlier photos with width at most L - wj.
        int k = upper_bound(widths.begin(), widths.end(), L - wj) - widths.begin();
        k = min(j, k);
        if (k > 0) best = max(best, pre[k - 1] + sj);
        pre[j] = (j > 0) ? max(pre[j - 1], sj) : sj;
    }
    cout << best << "\n";
    return 0;
}
