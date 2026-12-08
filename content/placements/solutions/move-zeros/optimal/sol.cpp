#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    int w = 0;                  // next place to write a non-zero number
    for (int i = 0; i < n; i++)
        if (a[i] != 0) a[w++] = a[i];
    for (int i = w; i < n; i++) a[i] = 0;   // everything after them becomes 0

    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
