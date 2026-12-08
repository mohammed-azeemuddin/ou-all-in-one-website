#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long d = 2; d * d <= n; d++)  // a divisor above sqrt(n) pairs with one below it
        if (n % d == 0) return false;
    return true;
}

int main() {
    string s;
    cin >> s;
    long long asciiSum = 0;
    for (char ch : s) asciiSum += (int)ch;  // add up the ASCII codes
    cout << (isPrime(s.size()) && isPrime(asciiSum) ? "Yes" : "No") << "\n";
    return 0;
}
