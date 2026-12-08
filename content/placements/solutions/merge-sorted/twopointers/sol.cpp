#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    cin >> m;
    vector<long long> b(m);
    for (auto &x : b) cin >> x;
    vector<long long> out;
    int i = 0, j = 0;                                // front of each array
    while (i < n && j < m)                           // take the smaller front element
        out.push_back(a[i] <= b[j] ? a[i++] : b[j++]);
    while (i < n) out.push_back(a[i++]);             // copy whatever is left
    while (j < m) out.push_back(b[j++]);
    for (size_t k = 0; k < out.size(); k++) cout << out[k] << (k + 1 < out.size() ? ' ' : '\n');
    return 0;
}
