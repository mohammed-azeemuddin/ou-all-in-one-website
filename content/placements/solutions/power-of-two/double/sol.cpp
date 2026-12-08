#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    // Double p until it reaches or passes N (N <= 10^18 < 2^60, so no overflow).
    long long p = 1;
    while (p < n) p *= 2;
    cout << (p == n ? "YES" : "NO") << "\n";
    return 0;
}
