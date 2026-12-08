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
        for (int j = 0; j < n; j++)
            if (i == j || i + j == n - 1)    // on either diagonal (the centre is added once)
                total += m[i][j];
    cout << total << "\n";
    return 0;
}
