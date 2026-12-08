#include <bits/stdc++.h>
using namespace std;

int main() {
    int L;
    cin >> L;
    const long long MOD = 1000000007LL;

    // one[i]:  rows of length i that end with a 1-metre tile
    // ok[i]:   rows that end with a 3 that already has a 1 before it
    // need[i]: rows that end with a 3 that still needs a 1 after it
    vector<long long> one(L + 1, 0), ok(L + 1, 0), need(L + 1, 0);
    for (int i = 1; i <= L; i++) {
        one[i] = (i == 1) ? 1 : (one[i - 1] + ok[i - 1] + need[i - 1]) % MOD;
        if (i == 3) {
            need[i] = 1;                 // a 3 at the very start waits for a 1
        } else if (i > 3) {
            ok[i] = one[i - 3];          // 3 placed right after a 1
            need[i] = ok[i - 3];         // 3 after a happy 3 still needs a 1
        }
    }
    cout << (one[L] + ok[L]) % MOD << "\n";   // the row may not end with a waiting 3
    return 0;
}
