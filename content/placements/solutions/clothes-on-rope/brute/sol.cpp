#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long L;
    cin >> n >> L;
    vector<long long> width(n);
    for (auto &w : width) cin >> w;

    // take[i] = 1 means cloth i is hung. Counting take up in binary lists every group of clothes.
    vector<int> take(n, 0);
    int best = 0;
    while (true) {
        long long total = 0;
        int count = 0;
        for (int i = 0; i < n; i++)
            if (take[i]) { total += width[i]; count++; }
        if (count > best && total + count + 1 <= L)   // widths plus count + 1 clips
            best = count;
        int i = 0;                                     // move on to the next group
        while (i < n && take[i] == 1) take[i++] = 0;
        if (i == n) break;                             // tried every group
        take[i] = 1;
    }
    cout << best << "\n";
    return 0;
}
