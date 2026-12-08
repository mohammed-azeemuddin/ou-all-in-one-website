#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;

    // Odd position: the natural number (n + 1) / 2. Even position: (n / 2) squared.
    if (n % 2 == 1) cout << (n + 1) / 2 << endl;
    else cout << (n / 2) * (n / 2) << endl;    // up to 2.5 × 10^17, fits in long long
    return 0;
}
