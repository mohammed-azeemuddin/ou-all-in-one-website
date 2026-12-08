#include <bits/stdc++.h>
using namespace std;

string a, b;

// LCS of a[i..] and b[j..]
int lcs(int i, int j) {
    if (i == (int)a.size() || j == (int)b.size()) return 0;   // one string is used up
    if (a[i] == b[j]) return 1 + lcs(i + 1, j + 1);           // take this matching character
    return max(lcs(i + 1, j), lcs(i, j + 1));                 // skip a character from a, or from b
}

int main() {
    cin >> a >> b;
    cout << lcs(0, 0) << "\n";
    return 0;
}
