#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int count = 0;
    for (int i = 0; i + 2 < n; i++)          // the group a[i], a[i+1], a[i+2]
        if (a[i] + a[i + 2] == a[i + 1]) count++;
    cout << count << "\n";
    return 0;
}
