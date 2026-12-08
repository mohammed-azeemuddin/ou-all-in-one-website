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
    // Try bases in order; base m + 1 always works (m is one digit there).
    long long b = 2;
    while (!allSame(m, b)) b++;
    cout << b << "\n";
    return 0;
}
