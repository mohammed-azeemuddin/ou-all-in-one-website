#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    // A power of two has exactly one 1 bit, and n - 1 clears it.
    cout << ((n & (n - 1)) == 0 ? "YES" : "NO") << "\n";
    return 0;
}
