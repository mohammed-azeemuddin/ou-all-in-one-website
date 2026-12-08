#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    vector<long long> out;
    for (int i = 0; i < n; i++) {
        bool repeat = false;
        for (int j = 0; j < i; j++)       // is the same value somewhere before?
            if (a[j] == a[i]) { repeat = true; break; }
        if (!repeat) out.push_back(a[i]); // first time we see it
    }
    for (size_t i = 0; i < out.size(); i++) cout << out[i] << (i + 1 < out.size() ? ' ' : '\n');
    return 0;
}
