#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, b;
    cin >> n >> b;
    const string DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (n == 0) { cout << "0\n"; return 0; }
    string out;
    while (n > 0) {
        out += DIGITS[n % b];       // the last digit in base b
        n /= b;                     // remove it
    }
    reverse(out.begin(), out.end());   // digits came out right to left
    cout << out << "\n";
    return 0;
}
