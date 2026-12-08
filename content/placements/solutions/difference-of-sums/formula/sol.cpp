#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, m;
    cin >> n >> m;
    long long total = m * (m + 1) / 2;            // 1 + 2 + ... + m
    long long k = m / n;                          // how many multiples of n are in 1..m
    long long divisible = n * k * (k + 1) / 2;    // n + 2n + ... + kn
    long long others = total - divisible;
    cout << llabs(divisible - others) << "\n";
    return 0;
}
