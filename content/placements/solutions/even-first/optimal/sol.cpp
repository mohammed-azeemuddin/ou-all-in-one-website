#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n), result;
    for (auto &x : a) cin >> x;

    for (long long x : a) if (x % 2 == 0) result.push_back(x);   // even numbers in order
    for (long long x : a) if (x % 2 != 0) result.push_back(x);   // then odd numbers in order

    for (int i = 0; i < n; i++) cout << result[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
