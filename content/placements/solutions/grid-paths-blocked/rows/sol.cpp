#include <bits/stdc++.h>
using namespace std;

int main() {
    const long long MOD = 1000000007;
    int R, C;
    cin >> R >> C;

    // prev = the row above, cur = the row being filled (1-based, index 0 is a zero border).
    vector<long long> prev(C + 1, 0), cur(C + 1, 0);
    for (int r = 0; r < R; r++) {
        string row;
        cin >> row;
        cur[0] = 0;
        for (int c = 1; c <= C; c++) {
            if (row[c - 1] == '#') cur[c] = 0;                     // blocked
            else if (r == 0 && c == 1) cur[c] = 1;                 // the start
            else cur[c] = (prev[c] + cur[c - 1] + prev[c - 1]) % MOD;
        }
        swap(prev, cur);   // this row is the row above for the next one
    }
    cout << prev[C] << "\n";
    return 0;
}
