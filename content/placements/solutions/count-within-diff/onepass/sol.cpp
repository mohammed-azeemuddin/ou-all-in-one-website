#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long num, d;
    cin >> num >> d;
    int count = 0;
    for (long long x : a)
        if (llabs(x - num) <= d) count++;    // within distance D of num
    cout << (count > 0 ? count : -1) << "\n";
    return 0;
}
