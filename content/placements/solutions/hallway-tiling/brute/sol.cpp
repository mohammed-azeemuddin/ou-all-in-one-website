#include <bits/stdc++.h>
using namespace std;

int main() {
    int L;
    cin >> L;
    const long long MOD = 1000000007LL;
    const int START = 0, ONE = 1, OK = 2, NEED = 3;   // what the last tile is (NEED = a 3 still waiting for a 1)

    // Build every tile sequence one tile at a time, using a stack instead of recursion.
    vector<pair<int, int>> stack = {{0, START}};      // (metres covered so far, last tile)
    long long count = 0;
    while (!stack.empty()) {
        auto [pos, last] = stack.back();
        stack.pop_back();
        if (pos == L) {
            if (last != NEED) count = (count + 1) % MOD;   // the row may not end with a waiting 3
            continue;
        }
        stack.push_back({pos + 1, ONE});              // a 1 can always go next
        if (pos + 3 <= L && last != NEED)
            stack.push_back({pos + 3, last == ONE ? OK : NEED});
    }
    cout << count << "\n";
    return 0;
}
