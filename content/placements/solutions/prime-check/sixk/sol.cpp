#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long n) {
    if (n < 2) return false;
    if (n < 4) return true;                         // 2 and 3
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (long long d = 5; d * d <= n; d += 6)       // try only 6k - 1 and 6k + 1
        if (n % d == 0 || n % (d + 2) == 0) return false;
    return true;
}

int main() {
    long long n;
    cin >> n;
    cout << (isPrime(n) ? "YES" : "NO") << "\n";
    return 0;
}
