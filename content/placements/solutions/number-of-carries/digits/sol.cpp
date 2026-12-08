#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, b;              // up to 10^18 fits in long long
    cin >> a >> b;
    int carry = 0, count = 0;
    while (a > 0 || b > 0) {
        int s = a % 10 + b % 10 + carry;   // last digits plus the carry from the right
        carry = s >= 10 ? 1 : 0;
        count += carry;
        a /= 10;                           // drop the last digit
        b /= 10;
    }
    cout << count << "\n";
    return 0;
}
