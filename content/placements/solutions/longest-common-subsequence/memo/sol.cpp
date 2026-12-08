#include <bits/stdc++.h>
using namespace std;

string a, b;
vector<vector<int>> memo;                     // memo[i][j] = lcs(i, j), or -1 if not solved yet

// LCS of a[i..] and b[j..]
int lcs(int i, int j) {
    if (i == (int)a.size() || j == (int)b.size()) return 0;   // one string is used up
    if (memo[i][j] != -1) return memo[i][j];                  // already solved
    int ans;
    if (a[i] == b[j]) ans = 1 + lcs(i + 1, j + 1);            // take this matching character
    else ans = max(lcs(i + 1, j), lcs(i, j + 1));
    return memo[i][j] = ans;                                  // write it down
}

int main() {
    cin >> a >> b;
    memo.assign(a.size(), vector<int>(b.size(), -1));
    cout << lcs(0, 0) << "\n";
    return 0;
}
