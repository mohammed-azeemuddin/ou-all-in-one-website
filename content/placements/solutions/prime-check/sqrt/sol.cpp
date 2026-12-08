#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    bool prime = n > 1;                               // 1 is not prime
    for (long long d = 2; prime && d * d <= n; d++)   // a divisor pair always has one side <= sqrt(n)
        if (n % d == 0) prime = false;
    cout << (prime ? "YES" : "NO") << "\n";
    return 0;
}
