#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
const int START = 0, ONE = 1, OK = 2, NEED = 3;   // what the last tile is (NEED = a 3 still waiting for a 1)
int L;
vector<vector<long long>> memo;                   // memo[last][pos], -1 if not worked out yet

// ways to finish the row from pos when the last tile is `last`
long long ways(int pos, int last) {
    if (pos == L) return last == NEED ? 0 : 1;    // the row may not end with a waiting 3
    if (memo[last][pos] != -1) return memo[last][pos];
    long long res = ways(pos + 1, ONE);           // a 1 can always go next
    if (pos + 3 <= L && last != NEED)
        res += ways(pos + 3, last == ONE ? OK : NEED);
    return memo[last][pos] = res % MOD;
}

int main() {
    cin >> L;
    memo.assign(4, vector<long long>(L + 1, -1));
    // Fill the memo from the far end first, so the recursion never goes deep.
    for (int pos = L; pos >= 1; pos--)
        for (int last = ONE; last <= NEED; last++) ways(pos, last);
    cout << ways(0, START) << "\n";
    return 0;
}
