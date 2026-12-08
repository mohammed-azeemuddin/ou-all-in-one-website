#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<long long>> m(n, vector<long long>(n));
    for (auto &row : m)
        for (auto &x : row) cin >> x;
    long long total = 0;
    for (int i = 0; i < n; i++)
        total += m[i][i] + m[i][n - 1 - i];  // the two diagonal cells of row i
    if (n % 2 == 1) total -= m[n / 2][n / 2]; // the centre was added twice
    cout << total << "\n";
    return 0;
}
