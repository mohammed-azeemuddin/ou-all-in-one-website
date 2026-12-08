#include <bits/stdc++.h>
using namespace std;

bool isLeap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }

int daysIn(int m, int y) {
    if (m == 2) return isLeap(y) ? 29 : 28;
    if (m == 4 || m == 6 || m == 9 || m == 11) return 30;
    return 31;
}

int main() {
    int d, m, y;
    long long n;
    char dot;
    cin >> d >> dot >> m >> dot >> y >> n;

    // While n goes past the end of this month, jump to the 1st of the next month.
    while (d + n > daysIn(m, y)) {
        n -= daysIn(m, y) - d + 1;     // days used to reach the 1st of next month
        d = 1;
        if (++m > 12) { m = 1; y++; }
    }
    d += n;                            // the rest fits inside this month
    printf("%02d.%02d.%04d\n", d, m, y);
    return 0;
}
