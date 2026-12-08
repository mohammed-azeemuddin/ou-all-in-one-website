#include <bits/stdc++.h>
using namespace std;

int main() {
    long long b, f, x, y;
    cin >> b >> f >> x >> y;

    long long best = 0;
    long long maxClub = min(b / 3, f / 2);
    for (long long c = 0; c <= maxClub; c++) {                            // c club sandwiches
        for (long long p = 0; 2 * p + 3 * c <= b && p + 2 * c <= f; p++)  // every number of plain ones that fits
            best = max(best, p * x + c * y);
    }
    cout << best << "\n";
    return 0;
}
