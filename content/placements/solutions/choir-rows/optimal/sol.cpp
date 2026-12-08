#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, w;
    long long g;
    cin >> n >> w >> g;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    sort(h.begin(), h.end());

    int rows = 0;
    int i = 0;             // next unused student in sorted order
    long long need = 0;    // smallest height allowed in the next row
    while (true) {
        // Skip students too short for the next row.
        while (i < n && h[i] < need) i++;
        if (i + w > n) break;            // not enough students left for a full row
        rows++;
        need = h[i + w - 1] + g;         // tallest in this row, plus the gap
        i += w;
    }
    cout << rows << "\n";
    return 0;
}
