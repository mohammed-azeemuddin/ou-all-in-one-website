#include <bits/stdc++.h>
using namespace std;

int main() {
    long long b, f, x, y;
    cin >> b >> f >> x >> y;

    long long best = 0;
    long long maxClub = min(b / 3, f / 2);
    for (long long c = 0; c <= maxClub; c++) {           // c club sandwiches
        long long p = min((b - 3 * c) / 2, f - 2 * c);    // as many plain ones as the rest allows
        best = max(best, p * x + c * y);
    }
    cout << best << "\n";
    return 0;
}
