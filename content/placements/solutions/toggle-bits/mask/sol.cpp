#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int length = 64 - __builtin_clzll(n);        // number of bits in n (n >= 1)
    long long mask = (1LL << length) - 1;        // all 1s, as many bits as n has
    cout << (n ^ mask) << "\n";                  // XOR with 1 flips each bit
    return 0;
}
