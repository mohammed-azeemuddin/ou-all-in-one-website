#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n), result;
    for (auto &x : a) cin >> x;

    for (long long x : a)
        if (x != 0) result.push_back(x);    // the non-zero numbers, in order
    while ((int)result.size() < n) result.push_back(0);   // the rest are zeros

    for (int i = 0; i < n; i++) cout << result[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
