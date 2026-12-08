#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    bool hasUpper = false, hasDigit = false, hasBad = false;
    // One pass: set a flag for each rule the character touches.
    for (char c : s) {
        if (c >= 'A' && c <= 'Z') hasUpper = true;
        else if (c >= '0' && c <= '9') hasDigit = true;
        else if (c == ' ' || c == '/') hasBad = true;
    }
    bool ok = s.size() >= 8 && hasUpper && hasDigit && !hasBad && !(s[0] >= '0' && s[0] <= '9');
    cout << (ok ? "Valid" : "Invalid") << endl;
    return 0;
}
