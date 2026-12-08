#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    string s;
    long long x, y;
    cin >> n >> s >> x >> y;

    long long next1 = 0, next2 = 0;                    // answers for pos + 1 and pos + 2
    for (int pos = n; pos >= 0; pos--) {               // fill from the far bank back to the start
        long long best = LLONG_MAX;
        for (int step = 1; step <= 2; step++) {
            long long price = (step == 1) ? x : y;
            int land = pos + step;
            if (land > n + 1) continue;                    // cannot jump past the far bank
            if (land <= n && s[land - 1] == '1') land--;   // loose stone: slip back one place
            if (land <= pos) continue;                     // went nowhere
            long long rest = (land == pos + 1) ? next1 : next2;
            best = min(best, price + rest);
        }
        next2 = next1;                                 // slide one step left
        next1 = best;
    }
    cout << next1 << "\n";                             // the answer for position 0
    return 0;
}
