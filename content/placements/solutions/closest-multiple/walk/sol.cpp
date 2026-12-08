#include <bits/stdc++.h>
using namespace std;

int main() {
    long long x, y;
    cin >> x >> y;
    for (long long d = 0;; d++) {
        if ((x + d) % y == 0) { cout << x + d << "\n"; break; }   // the larger side first: it wins a tie
        if ((x - d) % y == 0) { cout << x - d << "\n"; break; }
    }
    return 0;
}
