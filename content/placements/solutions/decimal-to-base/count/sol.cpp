#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, b;
    cin >> n >> b;
    const string DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    vector<int> digits = {0};                 // the number 0 in base b, last digit at the end
    for (long long step = 0; step < n; step++) {   // add 1, n times
        int i = (int)digits.size() - 1;
        while (i >= 0 && digits[i] == b - 1) {
            digits[i] = 0;                    // this digit rolls over, carry to the left
            i--;
        }
        if (i < 0) digits.insert(digits.begin(), 1);   // the carry made a new leading digit
        else digits[i]++;
    }
    string out;
    for (int d : digits) out += DIGITS[d];
    cout << out << "\n";
    return 0;
}
