#include <bits/stdc++.h>
using namespace std;

int apply(int x, char op, int y) {
    if (op == 'A') return x & y;   // AND
    if (op == 'B') return x | y;   // OR
    return x ^ y;                  // C = XOR
}

int main() {
    string s;
    cin >> s;
    // Replace the first "bit operator bit" with its result until one bit is left.
    while (s.size() > 1) {
        int value = apply(s[0] - '0', s[1], s[2] - '0');
        s = char('0' + value) + s.substr(3);   // builds a new, slightly shorter string each time
    }
    cout << s << "\n";
    return 0;
}
