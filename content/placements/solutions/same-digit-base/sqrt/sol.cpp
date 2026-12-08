#include <bits/stdc++.h>
using namespace std;

// Write m in base b and check that every digit equals the last one.
bool allSame(long long m, long long b) {
    long long last = m % b;
    while (m > 0) {
        if (m % b != last) return false;
        m /= b;
    }
    return true;
}

int main() {
    long long m;
    cin >> m;

    // Bases with b * b <= m: m has 3 or more digits, so check them one by one.
    for (long long b = 2; b * b <= m; b++) {
        if (allSame(m, b)) {
            cout << b << "\n";
            return 0;
        }
    }

    // Two equal digits d d: m = d * (b + 1) with d < b, so b = m / d - 1 for a divisor d.
    long long answer = m + 1;   // one digit in base m + 1 if nothing else works
    for (long long d = 1; d * d <= m; d++) {
        if (m % d == 0) {
            long long base = m / d - 1;
            if (base > d && base * base > m) answer = min(answer, base);
        }
    }
    cout << answer << "\n";
    return 0;
}
