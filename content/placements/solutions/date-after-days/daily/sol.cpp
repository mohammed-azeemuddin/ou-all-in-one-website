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

    // Turn the calendar one day at a time, n times.
    for (long long i = 0; i < n; i++) {
        d++;
        if (d > daysIn(m, y)) {        // past the end of the month
            d = 1;
            if (++m > 12) { m = 1; y++; }
        }
    }
    printf("%02d.%02d.%04d\n", d, m, y);
    return 0;
}
