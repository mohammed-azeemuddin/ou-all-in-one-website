#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int m = b.size();
    // Row i of the table only needs row i - 1, so keep just two rows.
    vector<int> prev(m + 1, 0), cur(m + 1, 0);
    for (char x : a) {
        for (int j = 1; j <= m; j++) {
            if (x == b[j - 1]) cur[j] = prev[j - 1] + 1;     // match: extend
            else cur[j] = max(prev[j], cur[j - 1]);          // drop a character
        }
        swap(prev, cur);                                    // this row becomes the previous one
    }
    cout << prev[m] << "\n";
    return 0;
}
