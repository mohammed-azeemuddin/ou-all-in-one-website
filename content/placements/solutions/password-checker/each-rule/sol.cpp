#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    bool longEnough = s.size() >= 8;

    bool hasUpper = false;
    for (char c : s) if (c >= 'A' && c <= 'Z') hasUpper = true;

    bool hasDigit = false;
    for (char c : s) if (c >= '0' && c <= '9') hasDigit = true;

    bool noBad = true;
    for (char c : s) if (c == ' ' || c == '/') noBad = false;

    bool startsOk = !s.empty() && !(s[0] >= '0' && s[0] <= '9');

    bool ok = longEnough && hasUpper && hasDigit && noBad && startsOk;
    cout << (ok ? "Valid" : "Invalid") << endl;
    return 0;
}
