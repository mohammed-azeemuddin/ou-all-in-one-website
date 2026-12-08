#include <bits/stdc++.h>
using namespace std;

int main() {
    unsigned long long n;
    cin >> n;
    int count = __builtin_popcountll(n);   // number of 1 bits
    int low = __builtin_ctzll(n);          // zeros below the lowest 1
    int high = 63 - __builtin_clzll(n);    // 63 minus the zeros above the highest 1
    cout << count << "#" << low << "#" << high << "\n";
    return 0;
}
