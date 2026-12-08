#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    long long n = stoll(s);
    int d = s.size();   // number of digits

    long long total = 0;   // can reach 10 × 9^10, more than 32 bits
    for (char ch : s) {
        int digit = ch - '0';
        // Raise the digit to the power d by multiplying it d times.
        long long power = 1;
        for (int k = 0; k < d; k++) power *= digit;
        total += power;
    }
    cout << (total == n ? "YES" : "NO") << "\n";
    return 0;
}
