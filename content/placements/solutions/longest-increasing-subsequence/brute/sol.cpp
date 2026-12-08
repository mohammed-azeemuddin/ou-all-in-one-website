#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> a;

// longest increasing subsequence from position i on; lastIdx = index of the last number taken (-1 = none)
int best(int i, int lastIdx) {
    if (i == n) return 0;
    int result = best(i + 1, lastIdx);                          // skip a[i]
    if (lastIdx == -1 || a[i] > a[lastIdx])
        result = max(result, 1 + best(i + 1, i));               // take a[i]
    return result;
}

int main() {
    cin >> n;
    a.resize(n);
    for (auto &x : a) cin >> x;
    cout << best(0, -1) << "\n";
    return 0;
}
