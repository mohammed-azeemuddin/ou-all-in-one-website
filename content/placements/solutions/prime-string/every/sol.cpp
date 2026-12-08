#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long d = 2; d < n; d++)       // try every possible divisor below n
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
