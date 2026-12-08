#include <bits/stdc++.h>
using namespace std;

// Square-and-multiply: about log2(exp) steps instead of exp steps.
long long power(long long base, int exp) {
    long long result = 1;
    while (exp > 0) {
        if (exp % 2 == 1) result *= base;
        base *= base;
        exp /= 2;
    }
    return result;
}

int main() {
    long long n;
    cin >> n;

    // Count the digits (0 still has one digit).
    int d = 1;
    for (long long m = n / 10; m > 0; m /= 10) d++;

    // Peel off digits with % 10 and add digit^d (can pass 32 bits, so long long).
    long long total = 0, m = n;
    do {
        total += power(m % 10, d);
        m /= 10;
    } while (m > 0);
    cout << (total == n ? "YES" : "NO") << "\n";
    return 0;
}
