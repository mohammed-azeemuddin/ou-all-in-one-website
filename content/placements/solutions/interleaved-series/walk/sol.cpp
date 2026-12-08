#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;

    // Write the mixed series term by term until we reach position n.
    long long nat = 0, sq = 0, term = 0;
    for (long long pos = 1; pos <= n; pos++) {
        if (pos % 2 == 1) { nat++; term = nat; }       // odd positions: natural numbers
        else { sq++; term = sq * sq; }                 // even positions: squares
    }
    cout << term << endl;
    return 0;
}
